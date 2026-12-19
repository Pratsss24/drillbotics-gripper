// =====================================================================
//  Body circle features - what each one is for, seen from several angles
// =====================================================================
//  Writes guide/circles.html. Every circle sketch in the Body steps is found
//  in the recorded construction, grouped by what it does, and drawn in orange
//  over the finished body from three directions.
//
//  Run:  node cad/circles.mjs
// =====================================================================
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { drawProjection, ProjectionCamera, makeCompound } from 'replicad';
import { builders, startRecording } from './model.mjs';

startRecording();
const OUT = fileURLToPath(new URL('../guide/', import.meta.url));
const xy = p => (Array.isArray(p) ? p : [p.x, p.y]);
const f1 = n => String(Math.round(n * 100) / 100);

const body = builders.body();
const ops = body.__ops;

// ---- which recorded operations are a single circle
function circleOf(prof) {
  if (!prof) return null;
  const bps = prof.innerShape.blueprints ?? [prof.innerShape];
  if (bps.length !== 1) return null;
  const cs = bps[0].curves;
  if (!cs.every(c => c.geomType === 'CIRCLE')) return null;
  const a = xy(cs[0].firstPoint), m = xy(cs[0].value((cs[0].firstParameter + cs[0].lastParameter) / 2));
  const b = xy(cs[0].lastPoint);
  const d = 2 * (a[0] * (m[1] - b[1]) + m[0] * (b[1] - a[1]) + b[0] * (a[1] - m[1]));
  const s = p => p[0] * p[0] + p[1] * p[1];
  const cx = (s(a) * (m[1] - b[1]) + s(m) * (b[1] - a[1]) + s(b) * (a[1] - m[1])) / d;
  const cy = (s(a) * (b[0] - m[0]) + s(m) * (a[0] - b[0]) + s(b) * (m[0] - a[0])) / d;
  return { c: [cx, cy], r: Math.hypot(a[0] - cx, a[1] - cy) };
}
const solidOf = o => {
  const p = o.prof.clone();
  return o.frame === 'XY' ? p.sketchOnPlane('XY', o.a).extrude(o.b - o.a)
    : p.sketchOnPlane('XY').extrude(o.b - o.a).rotate(90, [0, 0, 0], [1, 0, 0]).translate([0, o.b, 0]);
};

const circles = ops.map((o, i) => ({ o, i, c: circleOf(o.prof) })).filter(x => x.c && !x.o.loft);
const near = (a, b) => Math.abs(a - b) < 0.02;

// guide step numbers, so the page can say "steps 16-23"
const STEPS = JSON.parse(fs.readFileSync(path.join(OUT, 'steps.json'), 'utf8'));
const bodyHtml = STEPS.chapters[0].html.split('<section class="step').slice(1)
  .map(p => p.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
const stepOf = (c, frame) => {
  const want = `Circle Ø${f1(2 * c.r)}, centre (${f1(c.c[0])}, ${f1(c.c[1])})`;
  const plane = frame === 'XY' ? 'Top' : 'Front';
  const hit = bodyHtml.find(t => t.includes(want) && t.includes(`Sketch on the ${plane}`));
  return hit ? +hit.match(/step (\d+)/)[1] : null;
};

// ---- groups: what each circle is for
const GROUPS = [
  { key: 'flange', title: 'Mounting bolt holes + counterbores', frame: 'XY', match: c => near(c.r, 2.15) || near(c.r, 4),
    views: ['below', 'top', 'isoFront'],
    what: 'Four holes through the round mounting plate, so the gripper can be bolted to the end of the robot arm with four M4 screws.',
    detail: 'Each hole is made twice: a Ø4.3 hole straight through (just bigger than the 4 mm screw), and a Ø8 × 3 mm deep pocket on the back face — a <b>counterbore</b> — so the screw head sinks in and the plate sits flat against the arm.',
    where: 'At 45° on an 80 mm circle around the centre, so X and Y are both ±28.28.',
    plane: 'Top' },
  { key: 'cable', title: 'Cable hole', frame: 'XY', match: c => near(c.r, 8), views: ['below', 'top', 'isoFront'],
    what: 'One Ø16 hole in the middle of the mounting plate, for the servo and USB cables to come out of the back of the gripper into the arm.',
    detail: 'It goes through the 8 mm plate only (Z −1 to 9), into the hollow PCB bay above it.',
    where: 'Centre (0, 0) — exactly on the origin.', plane: 'Top' },
  { key: 'pcb', title: 'PCB standoffs (posts with screw holes)', frame: 'XY', match: c => near(c.r, 3) || near(c.r, 1.05),
    views: ['isoFrontCut', 'top', 'isoFront'],
    what: 'Four little posts inside the box that hold the 40 × 40 mm control board up off the floor, with a screw in each corner.',
    detail: 'Each corner is two steps: a Ø6 circle <b>Added</b> 5 mm tall (the post), then a Ø2.1 circle <b>Removed</b> down its middle (the pilot hole an M2.5 screw cuts its own thread into).',
    where: 'On a 34 mm square: X and Y both ±17. They stand on the 2 mm floor at Z 10–12, so the posts run Z 12 → 17.', plane: 'Top' },
  { key: 'servo', title: 'Servo screw holes', frame: 'XZ', match: c => near(c.r, 2), views: ['isoBack', 'back', 'isoFront'],
    what: 'Four holes in the top face of the servo bay. The servo has two mounting tabs (ears) with two screw holes each; these line up with them.',
    detail: 'They are Ø4 because an M3 brass heat-set insert is melted into each one with a soldering iron, and the servo screws go into the inserts.',
    where: 'X ±5 and Z 47.25 (rear pair) / 96.75 (front pair) — 49.5 mm apart, the DS3218MG tab spacing. They are drilled into the face at Y = 5.', plane: 'Front' },
  { key: 'usb', title: 'USB board screw holes', frame: 'XZ', match: c => near(c.r, 0.9), views: ['isoFront', 'front', 'right'],
    what: 'Two tiny holes either side of the USB-C opening in the right-hand wall, for the two M2 screws that hold the USB breakout board.',
    detail: 'Made just after the rectangular USB opening (steps 34–35).',
    where: 'X 27 (in the +X wall), Z 24 and 36 — 6 mm above and below the USB opening at Z 30.', plane: 'Front' },
  { key: 'pivot', title: 'Pivot pin holes', frame: 'XZ', match: c => near(c.r, 2.7), views: ['isoFront', 'front', 'top'],
    what: 'Four holes through both clevis plates at the front. The steel pins that the bell cranks and idler links swing on go through these.',
    detail: 'Ø5.4 for a Ø5 pin — 3D-printed holes come out a little small, so a bit of extra room is drawn in.',
    where: 'Z 112; X ±23 (inner pair, bell cranks) and ±43 (outer pair, idler links). Each goes right through both plates, Y −18 to 13.', plane: 'Front' },
];

// ---- cameras
const cam = (dir, x) => new ProjectionCamera([0, 0, 0], dir, x);
const CAMS = {
  isoFront:    { c: cam([1, -1, 0.8], [1, 1, 0]),   name: 'From the front-right, above' },
  isoFrontCut: { c: cam([1, -1, 0.8], [1, 1, 0]),   name: 'From the front-right, above — front wall cut away', cut: true },
  isoBack:     { c: cam([1, 1, 0.8], [-1, 1, 0]),   name: 'From the back-right, above' },
  below:       { c: cam([1, -1, -0.9], [1, 1, 0]),  name: 'From underneath — the face that bolts to the arm' },
  top:         { c: cam([0, 0, 1], [1, 0, 0]),      name: 'Looking straight down the gripper (Top plane, press N)' },
  front:       { c: cam([0, -1, 0], [1, 0, 0]),     name: 'Straight from the front (Front plane, press N)' },
  back:        { c: cam([0, 1, 0], [-1, 0, 0]),     name: 'Straight from the back' },
  right:       { c: cam([1, 0, 0], [0, 1, 0]),      name: 'Straight from the right side' },
};

// Project and flatten into SVG paths. Path data is already y-down.
const proj = (shape, c) => {
  const p = drawProjection(shape, c);
  return { vis: p.visible.toSVGPaths().flat(3), hid: p.hidden.toSVGPaths().flat(3), bb: p.visible.boundingBox.bounds };
};
const REP = await import('replicad');

const cache = {};
function bodyView(k) {
  if (cache[k]) return cache[k];
  const shape = CAMS[k].cut
    ? body.clone().cut(REP.drawRectangle(120, 30).translate([0, 30]).sketchOnPlane('XZ').extrude(-60).translate([0, -28.5, 0]))
    : body.clone();
  return (cache[k] = proj(shape, CAMS[k].c));
}

function figure(k, tools) {
  const B = bodyView(k);
  const T = proj(makeCompound(tools.map(t => t.clone())), CAMS[k].c);
  const b = B.bb, pad = 4;
  const x0 = b[0][0] - pad, y0 = -b[1][1] - pad, w = b[1][0] - b[0][0] + 2 * pad, h = b[1][1] - b[0][1] + 2 * pad;
  const sw = Math.max(w, h) / 420;
  const P = (list, cls) => list.map(d => `<path d="${d}" class="${cls}"/>`).join('');
  return `<figure><svg viewBox="${f1(x0)} ${f1(y0)} ${f1(w)} ${f1(h)}" style="--sw:${f1(sw)}">
<g class="bh">${P(B.hid, '')}</g><g class="tl">${P([...T.vis, ...T.hid], '')}</g><g class="bv">${P(B.vis, '')}</g></svg>
<figcaption>${CAMS[k].name}</figcaption></figure>`;
}

const sections = [];
const covered = new Set();
for (const g of GROUPS) {
  // circles that changed nothing (cut, then filled back in) are not guide steps
  const mine = circles.filter(x => x.o.frame === g.frame && g.match(x.c) && stepOf(x.c, x.o.frame))
    // the same hole cut twice (once before the shelf filled it): keep the last
    .filter((x, k, arr) => !arr.slice(k + 1).some(y => y.o.op === x.o.op && f1(y.c.r) === f1(x.c.r) && f1(y.c.c[0]) === f1(x.c.c[0]) && f1(y.c.c[1]) === f1(x.c.c[1])));
  if (!mine.length) { console.log('no circles for', g.key); continue; }
  mine.forEach(x => covered.add(x.i));
  const tools = mine.map(x => solidOf(x.o));
  const steps = [...new Set(mine.map(x => stepOf(x.c, x.o.frame)).filter(Boolean))].sort((a, b) => a - b);
  const rows = mine.map(x => `<tr><td>${stepOf(x.c, x.o.frame) ?? '—'}</td><td>${x.o.op === 'sub' ? 'Remove' : 'Add'}</td><td>Ø${f1(2 * x.c.r)}</td><td>(${f1(x.c.c[0])}, ${f1(x.c.c[1])})</td><td>${x.o.frame === 'XY' ? 'Z' : 'Y'} ${f1(Math.min(x.o.a, x.o.b))} → ${f1(Math.max(x.o.a, x.o.b))}</td></tr>`).join('');
  const range = steps.length > 1 && steps.at(-1) - steps[0] === steps.length - 1 ? `${steps[0]}–${steps.at(-1)}` : steps.join(', ');
  sections.push(`<section><h2>${g.title} <span>Body steps ${range}</span></h2>
<div class="txt"><p><b>What it is.</b> ${g.what}</p><p>${g.detail}</p><p><b>Where.</b> ${g.where}</p></div>
<div class="figs">${g.views.map(v => figure(v, tools)).join('')}</div>
<table><tr><th>Step</th><th>Result</th><th>Circle</th><th>Centre on the ${g.plane} plane</th><th>Solid spans</th></tr>${rows}</table></section>`);
  console.log(`${g.key.padEnd(7)} ${mine.length} circles, steps ${range}`);
}
const left = circles.filter(x => !covered.has(x.i));
if (left.length) console.log('UNGROUPED circles:', left.map(x => `${x.o.frame} r${f1(x.c.r)} (${x.c.c.map(f1)})`).join('; '));

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Body circle features</title>
<style>
:root{--ink:#1c2430;--mut:#5a6472;--acc:#e06a10;--bg:#fff;--rule:#d8dce2}
body{font:15px/1.5 "Segoe UI",Arial,sans-serif;color:var(--ink);background:var(--bg);margin:0;padding:24px 28px 60px;max-width:1240px}
h1{font-size:26px;margin:0 0 6px} .lead{color:var(--mut);max-width:880px}
h2{font-size:19px;margin:34px 0 8px;padding-bottom:6px;border-bottom:2px solid var(--acc)} h2 span{font-size:13px;color:var(--mut);font-weight:500;margin-left:8px}
.txt p{margin:0 0 6px;max-width:900px}
.figs{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:12px 0}
figure{margin:0;border:1px solid var(--rule);border-radius:8px;padding:8px;background:#fafbfc} svg{width:100%;height:300px;display:block}
figcaption{font-size:12.5px;color:var(--mut);text-align:center;margin-top:4px}
.bv path{fill:none;stroke:#2a323d;stroke-width:var(--sw);stroke-linejoin:round}
.bh path{fill:none;stroke:#c3c8cf;stroke-width:calc(var(--sw)*.6);stroke-dasharray:calc(var(--sw)*4) calc(var(--sw)*3)}
.tl path{fill:none;stroke:var(--acc);stroke-width:calc(var(--sw)*2.6);stroke-linejoin:round}
table{border-collapse:collapse;font-size:13px;margin-top:4px} th,td{padding:4px 10px;border-bottom:1px solid var(--rule);text-align:left} th{color:var(--mut);font-weight:600}
.how{border-left:4px solid var(--acc);background:#fdf3ea;padding:12px 16px;margin:18px 0;border-radius:0 6px 6px 0;max-width:960px}
.how ol{margin:6px 0 0;padding-left:22px} .how li{margin-bottom:3px}
.key{display:inline-block;width:26px;height:4px;background:var(--acc);vertical-align:middle;margin:0 4px}
</style></head><body>
<h1>The circles in the Body — what they are and where they go</h1>
<p class="lead">Every circle in the Body steps is either a <b>hole</b> (Remove) or a <b>round post</b> (Add). Below, each kind is drawn in <span class="key"></span> orange on the finished body from three directions. Grey dashed lines are edges hidden behind the body.</p>
<div class="how"><b>Drawing any circle step in Onshape — the same every time</b><ol>
<li>Click <b>Sketch</b>, pick the plane the step names (<b>Top</b> or <b>Front</b>) in the Features list, press <b>N</b>.</li>
<li>Press <b>C</b> (Circle). Click once roughly where the centre goes, move out, click again. Press <b>Esc</b>.</li>
<li>Press <b>D</b> (Dimension). Click the circle's edge, place the number, type the <b>diameter</b>, Enter.</li>
<li>Still in Dimension: click the <b>origin</b>, then the circle's <b>centre</b>, drag the number <b>below</b> → type the across distance (X). Do it again dragging to the <b>side</b> → type the up distance (Y on Top, Z on Front). The circle turns black.</li>
<li>Green tick, then <b>Extrude</b>: Add or Remove, depth, and starting offset exactly as the step says.</li></ol>
<p style="margin:8px 0 0"><b>Shortcut:</b> where a step repeats with only the position changing (the 4 bolt holes, the 4 posts…), you can draw all four circles in <b>one</b> sketch and extrude them together with one extrude. The result is identical; the guide only splits them one per step so each check volume is exact.</p></div>
${sections.join('\n')}
</body></html>`;
fs.writeFileSync(path.join(OUT, 'circles.html'), html);
console.log(`wrote guide/circles.html ${(html.length / 1024).toFixed(0)} kB`);
