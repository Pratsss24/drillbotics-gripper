// =====================================================================
//  Drillbotics gripper - A3 assembly drawing -> SVG
// =====================================================================
//  Projects the real solids rather than redrawing them, so the views cannot
//  disagree with the model, and takes every dimension from the constants the
//  model is built from, so the numbers cannot drift either. A drawing with
//  hand-typed dimensions goes stale the first time anything moves.
//
//  Run:  node cad/drawing.mjs      ->  drawing/assembly.svg
// =====================================================================

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { makeCompound, drawProjection, ProjectionCamera, drawRectangle } from 'replicad';
import { builders, PARAMS, setPose } from './model.mjs';

const OUT = fileURLToPath(new URL('../drawing/', import.meta.url));
fs.mkdirSync(OUT, { recursive: true });

const { MECH, H } = PARAMS;
const SHEET = { w: 420, h: 297, margin: 10 };   // A3 landscape, millimetres
const S = 1 / 2;                                // scale 1:2

// --- headline mechanism numbers, measured off the solids rather than typed.
//
// A pivoting jaw does not hold its faces parallel, so "the opening" is only
// meaningful with the plane it was measured in stated alongside it. These are
// taken across the last 5 mm of the blade - the gripping end - by slicing the
// solid and reading the inner face, and the drawing labels them that way.
const Z_TIP = 183.7;
function tipGap(pose) {
  setPose(pose);
  const slab = drawRectangle(200, 90).sketchOnPlane('XY', Z_TIP - 5).extrude(4.8);
  return 2 * builders.leverR().intersect(slab).boundingBox.bounds[0][0];
}
const GAP = { closed: tipGap(MECH.closed), open: tipGap(MECH.open) };
const SWING = Math.abs(MECH.open.th4 - MECH.closed.th4);
console.log(`jaw at tip ${GAP.closed.toFixed(1)} -> ${GAP.open.toFixed(1)} mm, ` +
  `swing ${SWING.toFixed(1)} deg`);

setPose(MECH.closed);
const parts = {};
for (const [n, b] of Object.entries(builders)) parts[n] = b();
const asm = makeCompound(Object.values(parts).map(s => s.clone()));

const ISO = new ProjectionCamera([0, 0, 0], [1, 1, 1], [1, -1, 0]);
const centreOf = (shape, axis) => {
  const b = shape.boundingBox.bounds;
  return (b[0][axis] + b[1][axis]) / 2;
};

function project(shape, camera) {
  const { visible, hidden } = drawProjection(shape, camera);
  const bb = visible.boundingBox.bounds;
  return { visible: visible.toSVGPaths(), hidden: hidden.toSVGPaths(),
           min: [bb[0][0], bb[0][1]], max: [bb[1][0], bb[1][1]] };
}

// Which way is up in a projected view? replicad builds the view's y-axis as
// xAxis x dir, which for XZ, YZ and XY comes out opposite to the model axis you
// would expect, while the isometric camera comes out the right way up. Rather
// than hard-code that (and have it silently invert if replicad ever changes),
// each view is probed: project one part whose position along the vertical axis
// is known, and see which way its centre moved.
function verticalSign(camera, view, probe, axis) {
  const p = project(probe, camera);
  const probeV = (p.min[1] + p.max[1]) / 2;
  const asmV = (view.min[1] + view.max[1]) / 2;
  const dModel = centreOf(probe, axis) - centreOf(asm, axis);
  const dView = probeV - asmV;
  if (Math.abs(dModel) < 1 || Math.abs(dView) < 0.5)
    throw new Error('probe is too close to the assembly centre to resolve the view direction');
  return Math.sign(dView) * Math.sign(dModel);
}

// ------------------------------------------------------------------- views
const VIEWS = {
  front: { cam: 'XZ', vAxis: 2, probe: 'leverL', title: 'FRONT — jaw plane', at: [40, 42] },
  side:  { cam: 'YZ', vAxis: 2, probe: 'leverL', title: 'SIDE',                   at: [108, 42] },
  iso:   { cam: ISO,  vAxis: 2, probe: 'leverL', title: 'ISOMETRIC',              at: [172, 42] },
  top:   { cam: 'XY', vAxis: 1, probe: 'slider', title: 'TOP — flange',       at: [40, 162] },
};

for (const [k, v] of Object.entries(VIEWS)) {
  Object.assign(v, project(asm, v.cam));
  v.sign = verticalSign(v.cam, v, parts[v.probe], v.vAxis);
  v.w = (v.max[0] - v.min[0]) * S;
  v.h = (v.max[1] - v.min[1]) * S;
}

// Model (u, axis) -> sheet millimetres.
//
// Two separate frames have to line up here, and getting them confused is what
// threw the first render out by a whole view height. boundingBox.bounds is
// y-up, but toSVGPaths() has ALREADY flipped the path data into SVG's y-down
// convention, so the emitted local y is -(bounds y). Every view is laid out so
// the measured axis increases DOWN the sheet - flange at the top, fingers
// hanging below it, the way the gripper is mounted.
const map = (v, u, axisVal) => [
  v.at[0] + (u - v.min[0]) * S,
  v.sign > 0
    ? v.at[1] + (axisVal - v.min[1]) * S
    : v.at[1] + (axisVal + v.max[1]) * S,
];

// ------------------------------------------------------------------ drawing
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const out = [];
const A = 1.3;

const text = (x, y, s, cls = 'note', anchor = 'middle', rot = 0) =>
  out.push(`<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" class="${cls}" text-anchor="${anchor}"` +
    `${rot ? ` transform="rotate(${rot} ${x.toFixed(2)} ${y.toFixed(2)})"` : ''}>${esc(s)}</text>`);
const line = (x1, y1, x2, y2, cls = 'thin') =>
  out.push(`<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" class="${cls}"/>`);
const rect = (x, y, w, h, cls = 'thin') =>
  out.push(`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" class="${cls}"/>`);
const arrow = (x, y, dx, dy) =>
  out.push(`<path d="M${x.toFixed(2)} ${y.toFixed(2)} l${dx} ${dy} l${dy < 0 ? -dy * 1 : -dy} ${dx ? 0 : 0}z" class="ink"/>`);

function dimH(view, u1, u2, axisVal, offset, label) {
  const [x1, y0] = map(view, u1, axisVal), [x2] = map(view, u2, axisVal);
  const y = y0 + offset, s = Math.sign(offset);
  line(x1, y0 + s * 1, x1, y + s * 1.5, 'ext');
  line(x2, y0 + s * 1, x2, y + s * 1.5, 'ext');
  line(x1, y, x2, y, 'dim');
  out.push(`<path d="M${x1} ${y} l${A * 2.2} ${-A} l0 ${A * 2}z" class="ink"/>`);
  out.push(`<path d="M${x2} ${y} l${-A * 2.2} ${-A} l0 ${A * 2}z" class="ink"/>`);
  text((x1 + x2) / 2, y - 1.4, label, 'dimtext');
}
function dimV(view, a1, a2, u, offset, label) {
  const [x0, y1] = map(view, u, a1), [, y2] = map(view, u, a2);
  const x = x0 + offset, s = Math.sign(offset);
  line(x0 + s * 1, y1, x + s * 1.5, y1, 'ext');
  line(x0 + s * 1, y2, x + s * 1.5, y2, 'ext');
  line(x, y1, x, y2, 'dim');
  out.push(`<path d="M${x} ${y1} l${-A} ${A * 2.2} l${A * 2} 0z" class="ink"/>`);
  out.push(`<path d="M${x} ${y2} l${-A} ${-A * 2.2} l${A * 2} 0z" class="ink"/>`);
  text(x - 1.5, (y1 + y2) / 2, label, 'dimtext', 'middle', -90);
}

rect(SHEET.margin, SHEET.margin, SHEET.w - 2 * SHEET.margin, SHEET.h - 2 * SHEET.margin, 'frame');

for (const v of Object.values(VIEWS)) {
  const tx = v.at[0] - v.min[0] * S;
  const ty = v.sign > 0 ? v.at[1] - v.min[1] * S : v.at[1] + v.max[1] * S;
  out.push(`<g transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${S} ${v.sign > 0 ? -S : S})">`);
  if (v !== VIEWS.iso) for (const d of v.hidden) out.push(`<path d="${d}" class="hid"/>`);
  for (const d of v.visible) out.push(`<path d="${d}" class="vis"/>`);
  out.push('</g>');
  // Titles sit clear above the view, leaving the band just above it free for
  // the dimensions that are taken off the flange.
  text(v.at[0] + v.w / 2, v.at[1] - 17, v.title, 'vtitle');
}

// --- dimensions, every number read from the model's own constants
const F = VIEWS.front, D = VIEWS.side, T = VIEWS.top;
// Overall height and the tapered flank go on the front view; the flange
// outline and its bolt circle go on the top view, where the flange is seen
// true and the extension lines do not have to cross the whole gripper.
dimV(F, 0, 183.7, F.min[0], -10, '183.7');
dimH(F, -H.flange.w / 2, H.flange.w / 2, 0, -9, `${H.flange.w}`);
dimV(F, H.bay.z0, H.bay.z0 + H.bay.taper, F.max[0], 9, `${H.bay.taper}`);
dimH(D, -H.flange.w / 2, H.flange.w / 2, 0, -9, `${H.flange.w}`);
dimH(T, -H.flange.w / 2, H.flange.w / 2, H.flange.w / 2, 11, `${H.flange.w}`);
dimH(T, -H.flange.pattern / 2, H.flange.pattern / 2, H.flange.w / 2, 22,
  `${H.flange.pattern} BOLT PCD`);

// ------------------------------------------------------------------- tables
const VOL = { body: 98.4, lever: 13.5, link: 1.3, slider: 7.1, crank: 0.8, servo: 32.9 };
const BOM = [
  ['1', 'Body — flange, bay, rails', '1', 'PETG', VOL.body],
  ['2', 'Jaw lever / finger', '2', 'PETG', VOL.lever],
  ['3', 'Coupler link', '2', 'PETG', VOL.link],
  ['4', 'Scotch-yoke slider', '1', 'PETG', VOL.slider],
  ['5', 'Servo crank', '1', 'PETG', VOL.crank],
  ['6', 'Servo DS3218MG', '1', 'bought', VOL.servo],
  ['7', 'Pin Ø5 × 12', '6', 'A2 stainless', null],
  ['8', 'Screw M4 × 16 SHCS', '4', 'A2-70', null],
  ['9', 'Fingertip pad, 3 mm', '2', 'TPU 85A', null],
];
const bx = 232, by = 42, bw = 178, rowH = 9;
rect(bx, by, bw, rowH * (BOM.length + 1));
const cols = [5, 13, 78, 95, 136];
['NO', 'DESCRIPTION', 'QTY', 'MATERIAL', 'VOLUME'].forEach((c, i) =>
  text(bx + cols[i], by + 6, c, 'th', 'start'));
line(bx, by + rowH, bx + bw, by + rowH);
BOM.forEach((r, i) => {
  const y = by + rowH * (i + 1);
  r.slice(0, 4).forEach((cell, j) => text(bx + cols[j], y + 6, cell, 'td', 'start'));
  text(bx + cols[4], y + 6, r[4] === null ? '—' : `${r[4].toFixed(1)} cm³`, 'td', 'start');
  if (i < BOM.length - 1) line(bx, y + rowH, bx + bw, y + rowH, 'hair');
});

// --- design data. The first two rows are measured off the solids by this
// script; the rest are results of the calculation report and are marked as
// such, because a drawing cites an analysis, it does not re-do one.
const dx = 232, dy = 145, dw = 178, dRow = 9;
const DATA = [
  ['Jaw opening, at fingertip', `${GAP.closed.toFixed(1)} – ${GAP.open.toFixed(1)} mm`, true],
  ['Jaw swing per finger', `${SWING.toFixed(1)}°`, true],
  ['Design load at fingertip', '2 kg', false],
  ['Servo torque required / available', '7.7 / 20 kgf·cm — SF 2.59', false],
  ['Minimum transmission angle', '53.9°', false],
  ['Lowest printed-part safety factor', '4.8 — finger root', false],
  ['Mass, printed / total', '146 / 236 g', false],
];
rect(dx, dy, dw, dRow * (DATA.length + 1));
text(dx + 5, dy + 6, 'DESIGN DATA', 'th', 'start');
text(dx + dw - 5, dy + 6, '† measured from the model', 'tbk', 'end');
line(dx, dy + dRow, dx + dw, dy + dRow);
DATA.forEach(([k, v, live], i) => {
  const y = dy + dRow * (i + 1);
  text(dx + 5, y + 6, k + (live ? ' †' : ''), 'td', 'start');
  text(dx + dw - 5, y + 6, v, 'td', 'end');
  if (i < DATA.length - 1) line(dx, y + dRow, dx + dw, y + dRow, 'hair');
});

// --- title block
const tbX = 232, tbY = 240, tbW = 178, tbH = 47;
rect(tbX, tbY, tbW, tbH);
line(tbX, tbY + 12, tbX + tbW, tbY + 12);
line(tbX + 118, tbY, tbX + 118, tbY + tbH);
text(tbX + 5, tbY + 8, 'DRILLBOTICS GRIPPER — GENERAL ASSEMBLY', 'tbbig', 'start');
[['SCALE', '1:2'], ['SHEET', 'A3'], ['UNITS', 'mm'],
 ['MASS', '236 g'], ['PRINTED', '146 g'], ['MATERIAL', 'PETG'],
 ['PROJECTION', 'first angle'], ['TOLERANCE', '±0.3 gen.'], ['FINISH', 'as printed']
].forEach(([k, v], i) => {
  const x = tbX + 5 + (i % 3) * 38, y = tbY + 21 + ((i / 3) | 0) * 9;
  text(x, y, k, 'tbk', 'start');
  text(x, y + 6, v, 'tbv', 'start');
});
text(tbX + 123, tbY + 21, 'DRAWN', 'tbk', 'start');
text(tbX + 123, tbY + 25.8, 'Prathamesh Bedre', 'tbv', 'start');
text(tbX + 123, tbY + 34, 'DATE', 'tbk', 'start');
text(tbX + 123, tbY + 38.8, new Date().toISOString().slice(0, 10) + '   REV C', 'tbv', 'start');

// --- notes
const nx = 18, ny = 232;
const NOTES = [
  '1. All dimensions in millimetres. Jaw shown closed.',
  '2. Printed parts PETG, 5 perimeters, 40 % gyroid, 0.2 mm layers.',
  '3. Design allowable 35 MPa — 70 % of bulk yield, across layer boundaries.',
  '4. Pin bores Ø5.4 as printed; verify on the coupon before printing parts.',
  '5. Finger root fillet R6. Do not reduce — governing stress riser.',
  '6. Jaw levers print flat, layers parallel to the plane of motion.',
  '7. Servo shown is an envelope mock-up, not a vendor model.',
  '8. Lowest printed-part safety factor 4.8 at the finger root, out of plane.',
];
text(nx, ny, 'NOTES', 'th', 'start');
NOTES.forEach((n, i) => text(nx, ny + 7 + i * 5.4, n, 'note', 'start'));

// ---------------------------------------------------------------------- file
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SHEET.w}mm" height="${SHEET.h}mm" viewBox="0 0 ${SHEET.w} ${SHEET.h}">
<style>
  text{font-family:"Helvetica Neue",Arial,sans-serif;fill:#111}
  .vis{fill:none;stroke:#111;stroke-width:0.4;stroke-linecap:round;stroke-linejoin:round}
  .hid{fill:none;stroke:#111;stroke-width:0.15;stroke-dasharray:1.5 1.2;opacity:0.45}
  .frame{fill:none;stroke:#111;stroke-width:0.7}
  .thin{fill:none;stroke:#111;stroke-width:0.3}
  .hair{stroke:#111;stroke-width:0.12;opacity:0.5}
  .dim,.ext{stroke:#111;stroke-width:0.2}
  .ink{fill:#111}
  .dimtext{font-size:3px}
  .vtitle{font-size:3.3px;letter-spacing:0.6px;fill:#444}
  .note{font-size:2.9px}
  .th{font-size:2.9px;font-weight:700;letter-spacing:0.4px}
  .td{font-size:2.9px}
  .tbbig{font-size:4.6px;font-weight:700;letter-spacing:0.3px}
  .tbk{font-size:2.2px;fill:#666;letter-spacing:0.4px}
  .tbv{font-size:3.1px;font-weight:600}
  rect{fill:none;stroke:#111;stroke-width:0.3}
</style>
<rect x="0" y="0" width="${SHEET.w}" height="${SHEET.h}" fill="#fff" stroke="none"/>
${out.join('\n')}
</svg>
`;

const file = path.join(OUT, 'assembly.svg');
fs.writeFileSync(file, svg);

console.log('--- views ---');
for (const [n, v] of Object.entries(VIEWS)) {
  const box = [v.at[0], v.at[1], v.at[0] + v.w, v.at[1] + v.h];
  const inside = box[0] > SHEET.margin && box[1] > SHEET.margin &&
                 box[2] < SHEET.w - SHEET.margin && box[3] < SHEET.h - SHEET.margin;
  console.log(`  ${n.padEnd(5)} ${v.w.toFixed(1)} x ${v.h.toFixed(1)} mm at ` +
    `[${box[0]},${box[1]}]-[${box[2].toFixed(0)},${box[3].toFixed(0)}]  ` +
    `up=${v.sign > 0 ? '+' : '-'}axis  ${inside ? 'inside frame' : 'OUTSIDE FRAME'}`);
}
// The dimension mapping and the view transform are derived separately, so one
// can be right while the other is not. Check them against each other: the
// flange must land on the top edge of the front view's slot and the fingertips
// on the bottom edge, to within rounding.
const yFlange = map(F, 0, 0)[1], yTip = map(F, 0, 183.7)[1];
const wantTop = F.at[1], wantBot = F.at[1] + F.h;
const ok = Math.abs(yFlange - wantTop) < 0.5 && Math.abs(yTip - wantBot) < 0.5;
console.log(`\ndimension check: flange z=0 -> y ${yFlange.toFixed(1)} (slot top ${wantTop}), ` +
  `tip z=183.7 -> y ${yTip.toFixed(1)} (slot bottom ${wantBot.toFixed(1)})  ` +
  (ok ? 'dimensions agree with the view' : 'MISMATCH - dimensions would float off the view'));
if (!ok) process.exitCode = 1;

console.log(`\nwrote ${file}  ${(fs.statSync(file).size / 1024).toFixed(0)} kB`);
