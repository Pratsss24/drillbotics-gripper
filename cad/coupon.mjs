// =====================================================================
//  Drillbotics gripper - printable fit-test coupons -> STEP
// =====================================================================
//  Print these BEFORE the real parts. Every fit dimension in the gripper is
//  a guess until measured on the machine that will print it: FDM holes and
//  pockets come out 0.2-0.4 mm undersize, and by how much depends on the
//  printer, the nozzle, the filament and the speed. Nobody can tell you the
//  number; the coupon can.
//
//  Each ladder brackets the dimension the model uses, so you are reading off
//  "which drawn size gives the fit I want" rather than "is the drawn size
//  right". Features are ordered small to large, and the bar under each one
//  grows with it, so a coupon on the bench is still readable without this file.
//  The clipped corner marks the SMALL end.
//
//  Print flat on the bed, in the same material and profile as the real parts
//  (PETG, 5 perimeters, 0.2 mm layers). Orientation matters: in both coupons
//  the test axis matches the real part, so a coupon printed on its side tells
//  you nothing.
//
//  Run:  node cad/coupon.mjs
// =====================================================================

import { fileURLToPath } from 'url';
import fs from 'fs';
import path from 'path';
import opencascade from 'replicad-opencascadejs';
import {
  setOC, drawCircle, drawRoundedRectangle, drawRectangle, measureVolume,
} from 'replicad';

const wasm = fileURLToPath(new URL(
  '../node_modules/replicad-opencascadejs/dist/replicad_single.wasm', import.meta.url));
setOC(await opencascade({ locateFile: () => wasm }));

const OUT = fileURLToPath(new URL('./step/', import.meta.url));
fs.mkdirSync(OUT, { recursive: true });

// ------------------------------------------------------------------ ladders
// `design` is what cad/model.mjs currently draws, for reference in the report.
const PIN_BORES   = { design: 5.4, sizes: [5.2, 5.3, 5.4, 5.5, 5.6] };
const SCREW_BORES = { design: 2.1, sizes: [1.9, 2.0, 2.1, 2.2] };
const YOKE_SLOTS  = { design: 6.2, sizes: [6.2, 6.3, 6.4, 6.5, 6.6] };

// Thicknesses are taken from the parts each ladder stands in for, because hole
// quality depends on how deep the hole is, not only how wide.
const T_PIN   = 10;   // jaw lever hub, 10 mm in Y
const T_SCREW = 5;    // PCB standoff height
const T_SLOT  = 6;    // slider plate, 6 mm in Y

const PITCH = 11;     // feature centres, both coupons
const BAR   = { w: 1.6, depth: 1, base: 2, step: 2 };

const inXY = (dwg, z0, z1) => dwg.sketchOnPlane('XY', z0).extrude(z1 - z0);
const centred = (n, pitch) => Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * pitch);

// An index bar that grows with the feature, so the ordering survives being
// picked up off the bench. Cut, not embossed: a raised feature would need
// support and would print differently from the plate around it.
//
// Each bar is checked against the plate as it goes on. A bar that overhangs the
// edge still cuts cleanly and still looks like a bar, but it comes out the same
// length as its neighbour - which would quietly destroy the only thing the bars
// are for. `got` below is how much of the bar actually landed on material.
const BARS = [];
const indexBar = (shape, label, i, [x, y], thick) => {
  const h = BAR.base + i * BAR.step;
  const bar = inXY(drawRectangle(BAR.w, h).translate([x, y]),
    thick - BAR.depth, thick + 1);
  let got = 0;
  try { got = measureVolume(shape.clone().intersect(bar.clone())); } catch { got = 0; }
  BARS.push({ label, n: i + 1, h, want: BAR.w * h * BAR.depth, got });
  return shape.cut(bar);
};

// The clipped corner that says which end is small. Asymmetric on purpose - a
// symmetric mark can be read two ways round.
const clipCorner = (shape, [x, y], thick) => shape.cut(inXY(
  drawRectangle(9, 9).rotate(45, [0, 0]).translate([x, y]), -1, thick + 1));

// =====================================================================
//  COUPON A - pin bores and screw bores
// =====================================================================
function buildBoreCoupon() {
  const w = (PIN_BORES.sizes.length + 1) * PITCH;      // 66 mm
  const pinY = 8, screwY = -7;

  // Stepped plate: the pin row is as thick as the lever hub, the screw row as
  // tall as a standoff. One plate, two honest depths.
  //
  // Each row is tall enough to carry its bars OUTBOARD of the holes. Putting
  // them between the two rows looked tidier and clipped the longest bars
  // against the step, which is the one thing a size index must not do.
  let c = inXY(drawRoundedRectangle(w, 24, 3).translate([0, 10]), 0, T_PIN)
    .fuse(inXY(drawRoundedRectangle(w, 18, 3).translate([0, -8]), 0, T_SCREW));

  centred(PIN_BORES.sizes.length, PITCH).forEach((x, i) => {
    c = c.cut(inXY(drawCircle(PIN_BORES.sizes[i] / 2).translate([x, pinY]), -1, T_PIN + 1));
    c = indexBar(c, 'pin', i, [x, 16], T_PIN);
  });

  centred(SCREW_BORES.sizes.length, PITCH).forEach((x, i) => {
    c = c.cut(inXY(drawCircle(SCREW_BORES.sizes[i] / 2).translate([x, screwY]),
      -1, T_SCREW + 1));
    c = indexBar(c, 'screw', i, [x, -13], T_SCREW);
  });

  // Clipped corner on the thin row, where no bar reaches it.
  return clipCorner(c, [-w / 2, -17], T_SCREW);
}

// =====================================================================
//  COUPON B - yoke slot widths
// =====================================================================
// The slot is the one running fit in the gripper that carries load while it
// slides, so it is also the one worth getting right before printing a slider.
function buildSlotCoupon() {
  const n = YOKE_SLOTS.sizes.length;
  const w = (n + 1) * PITCH;
  const slotL = 18, slotY = 4;

  let c = inXY(drawRoundedRectangle(w, 34, 3), 0, T_SLOT);

  centred(n, PITCH).forEach((x, i) => {
    const s = YOKE_SLOTS.sizes[i];
    c = c.cut(inXY(
      drawRoundedRectangle(s, slotL, s / 2 - 0.05).translate([x, slotY]),
      -1, T_SLOT + 1));
    c = indexBar(c, 'slot', i, [x, -11], T_SLOT);
  });

  return clipCorner(c, [-w / 2, -17], T_SLOT);
}

// =====================================================================
//  build, report, export
// =====================================================================
const parts = { coupon_bores: buildBoreCoupon(), coupon_slots: buildSlotCoupon() };

const bbox = s => {
  const b = s.boundingBox.bounds, f = n => n.toFixed(1).padStart(6);
  return `X[${f(b[0][0])},${f(b[1][0])}] Y[${f(b[0][1])},${f(b[1][1])}] Z[${f(b[0][2])},${f(b[1][2])}]`;
};

// --- index bars: fully landed on material, and monotonically longer?
// Same principle as the model's interference check - the geometry is asked
// whether it is what it claims to be, rather than assumed.
console.log('--- index bar check ---');
let barFail = 0;
for (const g of ['pin', 'screw', 'slot']) {
  const row = BARS.filter(x => x.label === g);
  const clipped = row.filter(x => x.got < x.want * 0.97);
  const ordered = row.every((x, i) => i === 0 || x.got > row[i - 1].got * 1.05);
  for (const x of clipped)
    console.log(`  CLIPPED ${g} bar ${x.n}: ${x.got.toFixed(0)} of ${x.want.toFixed(0)} mm3 on material`);
  if (!ordered) console.log(`  NOT MONOTONIC: ${g} bars do not grow in order`);
  barFail += clipped.length + (ordered ? 0 : 1);
}
console.log(barFail ? `  ${barFail} problem(s) - fix the layout before printing`
  : '  all bars fully supported and strictly increasing');

let total = 0;
console.log('\n--- coupons ---');
for (const [n, s] of Object.entries(parts)) {
  const v = measureVolume(s) / 1000;
  total += v;
  console.log(`${n.padEnd(13)} ${bbox(s)}  ${v.toFixed(1)} cm3`);
}
console.log(`\nboth coupons ${total.toFixed(1)} cm3 -> ~${(total * 1.27 * 0.85).toFixed(0)} g of PETG, ` +
  'well under an hour on most machines');

const table = (name, L, unit) => {
  console.log(`\n${name}  (model draws ${L.design} ${unit})`);
  L.sizes.forEach((s, i) => console.log(
    `  bar ${i + 1}: ${s.toFixed(1)} ${unit}${s === L.design ? '   <- as drawn' : ''}`));
};
console.log('\n--- what to measure (bars count up from the clipped corner) ---');
table('COUPON A, pin bores, 10 mm deep', PIN_BORES, 'mm');
table('COUPON A, screw bores, 5 mm deep', SCREW_BORES, 'mm');
table('COUPON B, yoke slot widths', YOKE_SLOTS, 'mm');

console.log(`
--- how to read them ---
Pin bores: a Pin5 h9 dowel should drop through under its own weight and show no
rock when you waggle it. Take the smallest bore that does. If even 5.6 binds,
your machine is losing more than 0.2 mm and the parts want reaming, not
redrawing - 5.4 drawn, reamed to 5.1, is the stronger joint anyway.

Screw bores: an M2 self-tapper should bite and pull down without splitting the
boss. Take the LARGEST bore that still bites - too tight is what cracks a
standoff, and a crack at the standoff is a dead PCB mount.

Yoke slot: the Pin6 crank pin should slide the full length with no step and no
side play. Side play here becomes lost motion at the jaw, doubled, so prefer
snug over free. Take the smallest slot that slides freely cold - PETG swells
slightly as the print cools and again in a warm hole.

Then put the winning numbers into cad/model.mjs: PIN.fit, H.pcb.boreD, and the
0.2 in the slider's yoke-slot cut. Re-run node cad/model.mjs and reprint.`);

for (const [n, s] of Object.entries(parts))
  fs.writeFileSync(path.join(OUT, `${n}.step`), Buffer.from(await s.blobSTEP().arrayBuffer()));
console.log(`\nwrote ${Object.keys(parts).length} coupons to step/`);
