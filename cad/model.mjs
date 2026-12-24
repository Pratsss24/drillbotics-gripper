// =====================================================================
//  Drillbotics gripper - parametric CAD model -> STEP
// =====================================================================
//  MECH values are the locked output of ../calc/gripper_calc.js. Do not edit
//  them by hand: re-run `node calc/gripper_calc.js --search` and copy.
//
//  Coordinate system (same as DESIGN_SPEC.md):
//    origin = centre of the flange's outer mounting face
//    +Z forward along the gripper axis    +X jaw opening    +Y servo shaft
//
//  Architecture note. The coupler links sweep outboard, from the slider pins
//  at X +/-16 out to the rocker pins at X +/-27..36. So the mechanism bay is
//  NARROW (32 mm) and open on its +Y face above Y = 5: the links pass over its
//  walls instead of through them. The slider runs on two rails above the links.
//
//  Run:  node cad/model.mjs           (closed pose)
//        node cad/model.mjs --open    (open pose)
// =====================================================================

import { fileURLToPath, pathToFileURL } from 'url';
import fs from 'fs';
import path from 'path';
import opencascade from 'replicad-opencascadejs';
import * as CALC from '../calc/parallel_calc.js';
import {
  setOC, draw, drawCircle, drawRoundedRectangle, drawRectangle,
  makeCompound, measureVolume,
} from 'replicad';

const wasm = fileURLToPath(new URL(
  '../node_modules/replicad-opencascadejs/dist/replicad_single.wasm', import.meta.url));
setOC(await opencascade({ locateFile: () => wasm }));

const OUT = fileURLToPath(new URL('./step/', import.meta.url));
fs.mkdirSync(OUT, { recursive: true });

const D = Math.PI / 180;
const OPEN = process.argv.includes('--open');

// ---------------------------------------------- locked mechanism (verified)
// Rev D: imported straight from the synthesis, so the CAD cannot drift from it.
const _W = CALC.RESULT, _ci = _W.closedIdx, _oi = _W.tr.length - 1 - _ci;
const poseAt = i => ({ phi: _W.tr[i].phi, s: _W.tr[i].s, th: _W.th[i] });
const MECH = {
  ...(_W.p), zServo: CALC.FIX.zServo, xSlider: CALC.FIX.xs, pitch: CALC.FIX.pitch,
  closed: poseAt(_ci), open: poseAt(_oi),
};
let POSE = OPEN ? MECH.open : MECH.closed;

// Intermediate poses for the --all interference sweep. A linkage that clears
// at both ends can still collide in the middle.
const SWEEP = _W.tr.map((_, i) => i).filter(i => i % 20 === 0).map(poseAt);

// ------------------------------------------------------------ housing sizes
const H = {
  // Circular mounting plate (the brief calls for a round base). d and pcd are
  // assumptions until the task sheet's numbers are in: 95 mm clears the gusset
  // and leaves 3.5 mm of plate outside each counterbore. The four holes sit at
  // 45 deg on the pitch circle, so `pattern` is their X and Y spacing.
  flange: { d: 95, w: 95, t: 8, gus: 4, holeD: 4.3, cbD: 8, cbT: 3, pcd: 80, pattern: 80 / Math.SQRT2, cableD: 16 },
  wide:   { w: 56, r: 4, wall: 3, z1: 48 },            // flange cavity, PCB, USB
  bay:    { w: 32, wall: 3, z0: 48, z1: 94, topY: 5, taper: 12 }, // narrow mechanism bay
  front:  { z0: 94, z1: 100 },
  pcb:    { web: 10, webT: 2, standoffH: 5, standoffD: 6, pattern: 34, boreD: 2.1 },
  usb:    { z: 30, openZ: 10, openY: 5, recZ: 14, recY: 8, recDepth: 1.5 },
};

// Y layer stack. Every collision in this design was resolved here.
const Y = {
  servoLo: -25,  servoHi: 15.5,     // DS3218MG, 40.5 mm tall, shaft on top
  bossHi:   16.5,                   // servo output boss
  tabLo:     5.2, tabHi:    7.2,      // tabs rest ON the bay top face at Y=5
  plateLoA: -17,  plateLoB: -11,    // lower clevis plate, 6 mm
  linkLoP: -10.5, linkHiP:  5.5,    // parallelogram links and bell-crank, 16 mm
  leverLo:  -4.5, leverHi:  5.5,    // (Rev C lever layer, kept for reference)
  plateHiA:  6,   plateHiB: 12,     // upper clevis plate, 6 mm
  bladeLo:  -9.5, bladeHi:  4.5,    // finger blade, 14 mm, centred on the links
  strutLo:  11,   strutHi: 19.5,    // ties the upper plate to the slider rails
  linkLo:    5.5, linkHi:  10.5,    // coupler links, 5 mm
  lugLo:    11,   lugHi:   20,      // slider coupler lugs
  crankLo:  16.5, crankHi: 20,      // servo crank, under the slider
  sliderLo: 20,   sliderHi: 26,     // slider plate, 6 mm
  railLo:   19,   railHi:  27,      // slider guide rails
};

const SERVO = { bodyX: 20, bodyZ: 40, shaftD: 6, tabPitch: 49.5, tabX: 10 };
// fit = bore diameter for a 5 mm pin. 5.4 is an FDM-as-printed clearance: holes
// print undersize by 0.2-0.4 mm on most machines. Ream to 5.1 for a tight fit.
const PIN = { d: 5, fit: 5.4 };
const RAIL = { x0: 24.5, x1: 27.5 };
// Two-plate clevis carrying all four ground pivots - the reference gripper's
// holder, in printable thicknesses and closed into a box by spine and posts.
const CLV = { xOut: 56, z0: 104, z1: 120, zRoot: 80, spine: 9, post: 4, hub: 8 };
// Finger, in closed-pose coordinates relative to the inner carrier pin (cz).
const FIN = { xc: CALC.FIX.xcClosed, face: 1.05, xOut: 36, back: 8, blk0: 8, blk1: 14,
              flare: 30, neck: 40, tip: 56, wRoot: 12, wNeck: 10, wTip: 5, gus: 7,
              padT: 3, padRec: 2, pad0: 32, pad1: 52, vee: 25, veeD: 4, hubC: 7 };

// Fillet radii are "largest that OpenCascade will accept here", not wishes. The
// spec asks for R6 at the finger root; the hub is only 16 mm across, so there is
// not 6 mm of flank to spend and the real achieved radius is logged on every run
// and reported below. FEM_PROCEDURE.md quotes whatever this prints.
const FILLETS = [];

// --------------------------------------------------------------- helpers
// --- construction recorder, for the Onshape / FeatureScript export.
// Every solid in this file is a 2D profile extruded between two bounds and then
// fused or cut. Tagging the profile where it is extruded, and wrapping fuse and
// cut, means the construction history falls out of the ordinary build. The
// alternative - describing the geometry a second time in the exporter - is a
// second thing to keep in step, and it would drift the first time either moved.
const REC = { on: false, patched: false };
const tag = (shape, op) => { if (REC.on) shape.__ops = [{ op: 'add', ...op }]; return shape; };

export function startRecording() {
  REC.on = true;
  if (REC.patched) return;
  let proto = Object.getPrototypeOf(inXY(drawCircle(1), 0, 1));
  while (proto && !Object.prototype.hasOwnProperty.call(proto, 'fuse'))
    proto = Object.getPrototypeOf(proto);
  if (!proto) throw new Error('could not find fuse() to wrap for recording');
  for (const [name, kind] of [['fuse', null], ['cut', 'sub']]) {
    const orig = proto[name];
    proto[name] = function (other, ...rest) {
      const out = orig.call(this, other, ...rest);
      if (REC.on) out.__ops = [
        ...(this.__ops ?? []),
        ...(other.__ops ?? []).map(o => ({ ...o, op: kind ?? o.op })),
      ];
      return out;
    };
  }
  REC.patched = true;
}

// A 2D profile whose axes are (global X, global Z), given a thickness in Y.
const inXZ = (dwg, yLo, yHi) => {
  const keep = REC.on ? dwg.clone() : null;
  return tag(dwg.sketchOnPlane('XY').extrude(yHi - yLo)
    .rotate(90, [0, 0, 0], [1, 0, 0]).translate([0, yHi, 0]),
    { frame: 'XZ', prof: keep, a: yLo, b: yHi });
};

// A 2D profile whose axes are (global Y, global Z), extruded along +X.
const inYZ = (dwg, x0, x1) => {
  const keep = REC.on ? dwg.clone() : null;
  return tag(dwg.sketchOnPlane('YZ', x0).extrude(x1 - x0),
    { frame: 'YZ', prof: keep, a: x0, b: x1 });
};

// A 2D profile in the global XY plane, extruded along +Z.
const inXY = (dwg, z0, z1) => {
  const keep = REC.on ? dwg.clone() : null;
  return tag(dwg.sketchOnPlane('XY', z0).extrude(z1 - z0),
    { frame: 'XY', prof: keep, a: z0, b: z1 });
};

// Fillet a 2D profile with the largest radius OCC accepts, trying big to small.
// A 2D fillet that overruns its flank does not always throw, so each result is
// validated by extruding it; a silent failure shows up as a zero volume.
const fillet2D = (label, dwg, radii, filter) => {
  for (const r of radii) {
    try {
      const out = dwg.clone().fillet(r, filter);
      if (measureVolume(out.clone().sketchOnPlane('XY').extrude(1)) > 1) {
        FILLETS.push(`${label} R${r}`);
        return out;
      }
    } catch { /* radius does not fit, try the next one down */ }
  }
  FILLETS.push(`${label} NONE`);
  return dwg;
};

// A ruled loft between two profiles, in the same (global X, global Z) frame as
// inXZ, giving a 45 deg gusset. Used where a 3D fillet is not available:
// replicad's EdgeFinder.inPlane only matches straight edges ("this will work
// only in lines"), and both junctions that want a fillet here are closed loops
// of lines AND arcs, so no selection can reach them. A lofted gusset is the
// same fix FEM_PROCEDURE.md names for Study 3, and it never fails silently.
// Local sketch z runs from the yHi face down to yLo, so dwgHi comes first.
const loftXZ = (dwgHi, dwgLo, yLo, yHi) => {
  const keep = REC.on ? [dwgLo.clone(), dwgHi.clone()] : null;
  return tag(dwgHi.sketchOnPlane('XY', 0)
    .loftWith(dwgLo.sketchOnPlane('XY', yHi - yLo), { ruled: true })
    .rotate(90, [0, 0, 0], [1, 0, 0]).translate([0, yHi, 0]),
    { frame: 'XZ', loft: keep, a: yLo, b: yHi });
};

// The same, for a junction that lies in the XY plane and steps along +Z.
const loftXY = (dwgLo, dwgHi, z0, z1) => {
  const keep = REC.on ? [dwgLo.clone(), dwgHi.clone()] : null;
  return tag(dwgLo.sketchOnPlane('XY', z0)
    .loftWith(dwgHi.sketchOnPlane('XY', z1), { ruled: true }),
    { frame: 'XY', loft: keep, a: z0, b: z1 });
};

const bbox = s => {
  const b = s.boundingBox.bounds, f = n => n.toFixed(1).padStart(7);
  return `X[${f(b[0][0])},${f(b[1][0])}] Y[${f(b[0][1])},${f(b[1][1])}] Z[${f(b[0][2])},${f(b[1][2])}]`;
};

const polar = (r, w, deg) => {
  const a = deg * D;
  return [r * Math.cos(a) - w * Math.sin(a), r * Math.sin(a) + w * Math.cos(a)];
};
// angle convention: measured from +Z (forward) toward the outboard side
const dirOf = (sx, deg) => [sx * Math.sin(deg * D), Math.cos(deg * D)];
const add = (p, v, k = 1) => [p[0] + k * v[0], p[1] + k * v[1]];
const G1 = sx => [sx * MECH.xg, MECH.zg];
const G2 = sx => [sx * (MECH.xg + MECH.pitch), MECH.zg];
const C1 = sx => add(G1(sx), dirOf(sx, POSE.th), MECH.Lp);
const C2 = sx => add(G2(sx), dirOf(sx, POSE.th), MECH.Lp);
const rockerPin = sx => add(G1(sx), dirOf(sx, POSE.th + MECH.beta), MECH.r4);
const sliderPin = sx => [sx * MECH.xSlider, POSE.s];

// A link as a 2D profile: two hub circles joined by a bar, with the four
// bar-to-hub notches filleted. The notch points sit where the bar flank meets
// each hub circle, so they can be named exactly.
function bar2D(label, pa, pb, w, ra, rb, radii = [3, 2.5, 2, 1.5, 1]) {
  const len = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]);
  const u = [(pb[0] - pa[0]) / len, (pb[1] - pa[1]) / len], n = [-u[1], u[0]];
  const ang = Math.atan2(u[1], u[0]) / D;
  let prof = drawCircle(ra).translate(pa)
    .fuse(drawRectangle(len, w).rotate(ang, [0, 0]).translate([(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2]))
    .fuse(drawCircle(rb).translate(pb));
  // a hub no wider than the bar is just a rounded end: it has no notch
  const k = r => (r > w / 2 + 0.2 ? Math.sqrt(r * r - w * w / 4) : null);
  const ka = k(ra), kb = k(rb), notches = [];
  for (const sg of [1, -1]) {
    if (ka !== null) notches.push(add(add(pa, u, ka), n, sg * w / 2));
    if (kb !== null) notches.push(add(add(pb, u, -kb), n, sg * w / 2));
  }
  return notches.length ? fillet2D(label, prof, radii, c => c.inList(notches)) : prof;
}

// =====================================================================
//  PART 1 - body: flange, wide section, mechanism bay, front structure
// =====================================================================
function buildBody() {
  const { flange: F, wide: W, bay: B, front: FR, pcb: P, usb: U } = H;

  // --- flange + wide section
  let body = inXY(drawCircle(F.d / 2), 0, F.t)
    .fuse(inXY(drawRoundedRectangle(W.w, W.w, W.r), F.t, W.z1));
  body = body.cut(inXY(
    drawRoundedRectangle(W.w - 2 * W.wall, W.w - 2 * W.wall, 2), F.t, W.z1));

  // --- 45 deg gusset around the base of the wide section.
  // This junction is Study 3's whole subject: an 8 mm flange meeting a 3 mm wall
  // under a 7.2 N.m overhung moment. It is fused BEFORE the mounting holes are
  // cut, so the holes are bored through it and the bolts still pass.
  body = body.fuse(loftXY(
    drawRoundedRectangle(W.w + 2 * F.gus, W.w + 2 * F.gus, W.r + F.gus),
    drawRoundedRectangle(W.w, W.w, W.r), F.t, F.t + F.gus));
  FILLETS.push(`body flange junction 45 deg gusset ${F.gus} mm`);

  // --- mechanism bay: U-channel, open on +Y above topY
  body = body.fuse(inXZ(drawRectangle(B.w, B.z1 - B.z0).translate([0, (B.z0 + B.z1) / 2]),
    Y.servoLo - B.wall, B.topY));

  // --- tapered flank from the wide section down to the bay.
  // Styling cue taken from the reference gripper, and a square step at z = 48
  // was a stress riser sitting right next to the junction Study 3 already
  // worries about. The taper lives at Y <= 5, below the rails (Y 19..27) and
  // behind the links (z >= 76), so it costs no clearance anywhere.
  const tz0 = B.z0, tz1 = B.z0 + B.taper;
  const trap = (wLo, wHi, z0, z1) => draw([-wLo / 2, z0])
    .lineTo([-wHi / 2, z1]).lineTo([wHi / 2, z1]).lineTo([wLo / 2, z0]).close();
  body = body.fuse(inXZ(trap(W.w, B.w, tz0, tz1), Y.servoLo - B.wall, B.topY));

  body = body.cut(inXZ(drawRectangle(B.w - 2 * B.wall, B.z1 - B.z0 + 2)
    .translate([0, (B.z0 + B.z1) / 2]), Y.servoLo, B.topY + 1));
  // hollow the taper too, or it prints as a solid lump of nothing
  body = body.cut(inXZ(trap(W.w - 2 * W.wall, B.w - 2 * B.wall, tz0 - 1, tz1 + 1),
    Y.servoLo, B.topY + 1));

  // --- front bridge, carrying the servo's front mounting tab.
  // Kept narrow (16 mm) so it clears the jaw lever hubs, which reach inboard
  // to X = +/-9 as they rotate.
  body = body.fuse(inXZ(drawRectangle(16, FR.z1 - FR.z0).translate([0, (FR.z0 + FR.z1) / 2]),
    Y.servoLo - B.wall, B.topY));
  // servo tabs land on the Y=5 top face; only insert holes go into it
  for (const dz of [-SERVO.tabPitch / 2, SERVO.tabPitch / 2])
    for (const sx of [-1, 1])
      body = body.cut(inXZ(drawCircle(2.0).translate([sx * SERVO.tabX / 2, MECH.zServo + dz]),
        B.topY - 7, B.topY + 1));
  // rear servo tab shelf, inside the wide section where nothing swings
  // The shelf has to reach real walls. Between z 48 and 60 the bay walls are the
  // tapered flanks, 21-25 mm out, not the 13 mm bay walls further forward - a
  // shelf only as wide as the bay floats free there (it did, through Rev C).
  // So: full width inside the wide section, then stepped in to follow the taper.
  const shelfZ0 = MECH.zServo - SERVO.tabPitch / 2 - 4.5;
  body = body
    .fuse(inXZ(drawRectangle(W.w - 2 * W.wall + 2, B.z0 - shelfZ0)
      .translate([0, (shelfZ0 + B.z0) / 2]), B.topY - 5, B.topY))
    .fuse(inXZ(drawRectangle(46, shelfZ0 + 9 - B.z0)
      .translate([0, (B.z0 + shelfZ0 + 9) / 2]), B.topY - 5, B.topY));
  // 5 mm thick so an M3 heat-set insert has something to sit in, and the two
  // rear insert holes are cut AFTER the shelf, or the shelf fills them back in.
  for (const sx of [-1, 1])
    body = body.cut(inXZ(drawCircle(2.0)
      .translate([sx * SERVO.tabX / 2, MECH.zServo - SERVO.tabPitch / 2]), B.topY - 6, B.topY + 1));

  // --- flange features
  const half = F.pattern / 2;
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const at = [sx * half, sy * half];
    body = body.cut(inXY(drawCircle(F.holeD / 2).translate(at), -1, F.t + F.gus + 1))
               .cut(inXY(drawCircle(F.cbD / 2).translate(at), -1, F.cbT));
  }
  body = body.cut(inXY(drawCircle(F.cableD / 2), -1, F.t + 1));

  // --- PCB bay: web, standoffs, 30 mm clear above the board
  body = body.fuse(inXY(
    drawRoundedRectangle(W.w - 2 * W.wall, W.w - 2 * W.wall, 2), P.web, P.web + P.webT));
  const sh = P.pattern / 2, topZ = P.web + P.webT + P.standoffH;
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const at = [sx * sh, sy * sh];
    body = body.fuse(inXY(drawCircle(P.standoffD / 2).translate(at), P.web + P.webT, topZ))
               .cut(inXY(drawCircle(P.boreD / 2).translate(at), P.web, topZ + 1));
  }
  body = body.cut(inXY(drawRectangle(8, 6).translate([0, -(W.w / 2 - W.wall - 3)]),
    P.web, P.web + P.webT + 1));

  // --- USB-C through the +X wall, with an outer recess for the breakout board
  const xo = W.w / 2;
  body = body
    .cut(inXZ(drawRectangle(W.wall + 3, U.openZ).translate([xo - W.wall / 2, U.z]),
      -U.openY / 2, U.openY / 2))
    .cut(inXZ(drawRectangle(U.recDepth, U.recZ).translate([xo - U.recDepth / 2, U.z]),
      -U.recY / 2, U.recY / 2));
  for (const dz of [-6, 6])
    body = body.cut(inXZ(drawCircle(0.9).translate([xo - 1, U.z + dz]), -4, 4));

  // --- slider guide rails, above the links, tied to the wide section and front
  for (const sx of [-1, 1]) {
    body = body.fuse(inXZ(
      drawRectangle(RAIL.x1 - RAIL.x0, FR.z1 - B.z0)
        .translate([sx * (RAIL.x0 + RAIL.x1) / 2, (B.z0 + FR.z1) / 2]),
      Y.railLo, Y.railHi));
    // front tie back to the bridge
    body = body.fuse(inXZ(
      drawRectangle(RAIL.x1 - (B.w / 2 - 1), FR.z1 - FR.z0)
        .translate([sx * (RAIL.x1 + B.w / 2 - 1) / 2, (FR.z0 + FR.z1) / 2]),
      Y.railLo, Y.railHi));
  }

  // --- two-plate clevis carrying the four ground pivots (reference: holder).
  // Lower plate roots along the bay walls from z = zRoot; the upper plate sits
  // ahead of the coupler links and the rocker pin, which sweep underneath its
  // back edge. Spine and outer posts close the two plates into a box, so the
  // out-of-plane couple from a load on the fingertip goes round a frame instead
  // of bending two 6 mm cantilevers.
  const C = CLV;
  const lower = fillet2D('clevis lower plate corners', draw([-B.w / 2, C.zRoot])
    .lineTo([-C.xOut, C.z0]).lineTo([-C.xOut, C.z1]).lineTo([C.xOut, C.z1])
    .lineTo([C.xOut, C.z0]).lineTo([B.w / 2, C.zRoot]).close(),
    [6, 4, 3], c => c.inList([[-C.xOut, C.z1], [C.xOut, C.z1]]));
  body = body.fuse(inXZ(lower, Y.plateLoA, Y.plateLoB));
  // the plate must not fill the servo cavity it has just been drawn across
  body = body.cut(inXZ(drawRectangle(B.w - 2 * B.wall, B.z1 - (C.zRoot - 2))
    .translate([0, (C.zRoot - 2 + B.z1) / 2]), Y.servoLo, B.topY + 1));

  const upper = fillet2D('clevis upper plate corners',
    drawRectangle(2 * C.xOut, C.z1 - C.z0).translate([0, (C.z0 + C.z1) / 2]),
    [6, 4, 3], c => c.inList([[-C.xOut, C.z1], [C.xOut, C.z1]]));
  body = body.fuse(inXZ(upper, Y.plateHiA, Y.plateHiB));

  // spine: continues the front bridge forward between the plates
  body = body.fuse(inXZ(drawRectangle(2 * C.spine, C.z1 - FR.z1)
    .translate([0, (FR.z1 + C.z1) / 2]), Y.plateLoA, Y.plateHiB));
  for (const sx of [-1, 1]) {
    // outer posts, outboard of everything that swings
    body = body.fuse(inXZ(drawRectangle(C.post, 8)
      .translate([sx * (C.xOut - C.post / 2), C.z0 + 4]), Y.plateLoA, Y.plateHiB));
    // columns up from the bay walls, and struts from the rail ties to the
    // upper plate. Both run above the coupler layer and ahead of the slider lugs.
    body = body.fuse(inXZ(drawRectangle(B.wall, 4.5)
      .translate([sx * (B.w / 2 - B.wall / 2), B.z1 - 2.25]), B.topY, Y.strutHi));
    body = body.fuse(inXZ(drawRectangle(RAIL.x1 - (B.w / 2 - 1), C.z0 + 4 - (B.z1 - 1))
      .translate([sx * (RAIL.x1 + B.w / 2 - 1) / 2, (B.z1 - 1 + C.z0 + 4) / 2]),
      Y.strutLo, Y.strutHi));
    // --- 45 deg gussets at the strut joints (Rev D.1, after FEM study 3).
    // Each strut met the upper plate over only 1 x 4 mm and the rail tie over
    // 0.5 mm, and the FEM peak sat at those re-entrant corners. A triangle in
    // the YZ plane, extruded across the strut width in X, fills each corner.
    const sX = [sx * (B.w / 2 - 1), sx * RAIL.x1].sort((p, q) => p - q);
    const tri = (p0, p1, p2) => inYZ(draw(p0).lineTo(p1).lineTo(p2).close(), sX[0], sX[1]);
    const G = 4;
    // strut top (z 108) into the upper plate's outer face (Y 12)
    body = body.fuse(tri([Y.plateHiB - 0.5, C.z0 + 4 - 0.5], [Y.plateHiB + G, C.z0 + 4 - 0.5], [Y.plateHiB - 0.5, C.z0 + 4 + G]));
    // strut underside (Y 11) into the upper plate's back face (z 104)
    body = body.fuse(tri([Y.strutLo + 0.5, C.z0 + 0.5], [Y.strutLo - 3, C.z0 + 0.5], [Y.strutLo + 0.5, C.z0 - 3]));
    // strut face (Y 19.5) onto the top of the rail tie (z 100)
    body = body.fuse(tri([Y.strutHi - 0.5, FR.z1 - 0.5], [Y.strutHi + 3, FR.z1 - 0.5], [Y.strutHi - 0.5, FR.z1 + 3]));
    // rail inner face into the tie's back face, in the plane of the slider: small,
    // because the slider's rounded corner passes 1 mm away at full close
    body = body.fuse(inXZ(draw([sx * RAIL.x0, FR.z0 - 1]).lineTo([sx * (RAIL.x0 - 1), FR.z0 + 0.3])
      .lineTo([sx * RAIL.x0, FR.z0 + 0.3]).close(), Y.railLo, Y.railHi));
    // pivot bores last, and through the gussets, so the pins still go in from +Y
    for (const g of [G1(sx), G2(sx)])
      body = body.cut(inXZ(drawCircle(PIN.fit / 2).translate(g), Y.plateLoA - 1, Y.plateHiB + G + 1));
  }
  FILLETS.push('clevis closed by spine + 2 posts + 2 struts');
  FILLETS.push('strut joints: 45 deg gussets, 4 mm / 3 mm / 3 mm, plus 1 mm at the rail tie');

  return body;
}

// =====================================================================
//  PART 2 - bell-crank: inner parallelogram link + rocker arm (reference: link 1)
// =====================================================================
function buildBell(sx) {
  const tagS = sx > 0 ? 'R' : 'L', g = G1(sx), c = C1(sx), bp = rockerPin(sx);
  // One profile, full link height. The rocker arm carries the whole jaw moment
  // back to the coupler, so it gets the full link height.
  // Fused as solids, not as profiles: the two share the hub circle exactly and
  // the 2D boolean cannot split coincident arcs.
  let part = inXZ(bar2D(`bell${tagS} link`, g, c, 12, CLV.hub, FIN.hubC), Y.linkLoP, Y.linkHiP)
    .fuse(inXZ(bar2D(`bell${tagS} rocker`, g, bp, 11, CLV.hub, 5.5, [4, 3, 2.5, 2, 1.5]),
      Y.linkLoP, Y.linkHiP));
  for (const q of [g, c, bp])
    part = part.cut(inXZ(drawCircle(PIN.fit / 2).translate(q), Y.linkLoP - 1, Y.linkHiP + 1));
  return part;
}

// =====================================================================
//  PART 3 - idler link: outer parallelogram link (reference: link 4)
// =====================================================================
function buildIdler(sx) {
  const g = G2(sx), c = C2(sx);
  // Ground end is a plain R6 rounded end, not an R8 hub: the rocker arm sweeps
  // past 12.2 mm from this pivot at full close and an R8 hub would foul it.
  let part = inXZ(bar2D(`idler${sx > 0 ? 'R' : 'L'}`, g, c, 12, 6, FIN.hubC),
    Y.linkLoP, Y.linkHiP);
  for (const q of [g, c])
    part = part.cut(inXZ(drawCircle(PIN.fit / 2).translate(q), Y.linkLoP - 1, Y.linkHiP + 1));
  return part;
}

// =====================================================================
//  PART 3b - finger: forked carrier + slender blade with a padded gauge tip
// =====================================================================
//  The carrier hangs on both links, so it translates without rotating and the
//  two blades stay parallel at every opening. Blade form follows the brief:
//    * 5 mm rounded nose, to reach and flick switches and levers
//    * 20 x 14 mm TPU pad just behind it, to carry samples and glass
//    * bare 90 deg vee behind the pad, to centre bolts and rods
//  F is written for the right finger in the closed pose; pt() shifts it by the
//  current opening and mirrors it for the left.
function fingerFrame(sx) {
  const ox = sx * C1(sx)[0] - FIN.xc, cz = C1(sx)[1];
  return { cz, pt: (x, z) => [sx * (x + ox), cz + z] };
}

function buildFinger(sx) {
  const F = FIN, { pt } = fingerFrame(sx), tagS = sx > 0 ? 'R' : 'L';
  const poly = pts => { let d = draw(pt(...pts[0])); for (const q of pts.slice(1)) d = d.lineTo(pt(...q)); return d.close(); };

  // cheeks: two plates straddling the links, double shear on both pins
  const cheek = () => drawRoundedRectangle(F.xOut - F.face, F.blk1 + F.back, 4)
    .translate(pt((F.xOut + F.face) / 2, (F.blk1 - F.back) / 2));
  let fin = inXZ(cheek(), Y.plateLoA, Y.plateLoB).fuse(inXZ(cheek(), Y.plateHiA, Y.plateHiB));

  // block joining the cheeks, ahead of the link ends
  const blk = z1 => poly([[F.face, F.blk0], [F.xOut, F.blk0], [F.xOut, F.blk1], [F.face, z1]]);
  fin = fin.fuse(inXZ(blk(F.blk1), Y.plateLoA, Y.plateHiB));

  // blade
  let blade = poly([[F.face, F.blk0], [F.xOut, F.blk0], [F.xOut, F.blk1],
    [F.face + F.wRoot, F.flare], [F.face + F.wNeck, F.neck],
    [F.face + F.wTip, F.tip], [F.face, F.tip]]);
  blade = fillet2D(`finger${tagS} flare`, blade, [8, 6, 4, 3],
    c => c.inList([pt(F.face + F.wRoot, F.flare)]));
  blade = fillet2D(`finger${tagS} nose`, blade, [2, 1.5, 1],
    c => c.inList([pt(F.face + F.wTip, F.tip), pt(F.face, F.tip)]));
  fin = fin.fuse(inXZ(blade, Y.bladeLo, Y.bladeHi));

  // Ribs from the full-height block down onto the blade, top and bottom: the
  // blade root is where a load on the fingertip turns the corner. Each is a
  // triangle drawn in the YZ plane and extruded across the blade root, started
  // 0.5 mm inside the block and the blade so it fuses rather than just touches.
  const { cz } = fingerFrame(sx);
  const xa = pt(F.face, 0)[0], xb = pt(F.face + F.wRoot, 0)[0];
  const rib = (yBlade, yPlate) => {
    const e = Math.sign(yPlate - yBlade) * 0.5;
    return inYZ(draw([yBlade - e, cz + F.blk1 - 0.5]).lineTo([yPlate, cz + F.blk1 - 0.5])
      .lineTo([yBlade - e, cz + F.blk1 + F.gus]).close(), Math.min(xa, xb), Math.max(xa, xb));
  };
  fin = fin.fuse(rib(Y.bladeHi, Y.plateHiB)).fuse(rib(Y.bladeLo, Y.plateLoA));
  FILLETS.push(`finger${tagS} blade root ribs ${F.gus} mm`);

  for (const q of [C1(sx), C2(sx)])
    fin = fin.cut(inXZ(drawCircle(PIN.fit / 2).translate(q), Y.plateLoA - 1, Y.plateHiB + 1));

  // pad recess, and the vee behind it
  fin = fin.cut(inXZ(drawRectangle(F.padRec, F.pad1 - F.pad0)
    .translate(pt(F.face + F.padRec / 2, (F.pad0 + F.pad1) / 2)), Y.bladeLo - 1, Y.bladeHi + 1));
  const side = F.veeD * Math.SQRT2;
  fin = fin.cut(inXZ(drawRectangle(side, side).rotate(45, [0, 0]).translate(pt(F.face, F.vee)),
    Y.bladeLo - 1, Y.bladeHi + 1));
  return fin;
}

// TPU pad, 3 mm, standing 1 mm proud of the blade face
function buildPad(sx) {
  const F = FIN, { pt } = fingerFrame(sx);
  return inXZ(drawRectangle(F.padT, F.pad1 - F.pad0)
    .translate(pt(F.face + F.padRec - F.padT / 2, (F.pad0 + F.pad1) / 2)), Y.bladeLo, Y.bladeHi);
}

// =====================================================================
//  PART 3c - coupler link, posed between its two pin centres
// =====================================================================
function buildLink(sx) {
  const [ax, az] = sliderPin(sx), [bx, bz] = rockerPin(sx);
  const len = Math.hypot(bx - ax, bz - az);
  const ang = Math.atan2(bz - az, bx - ax) / D;
  let link = inXZ(drawRoundedRectangle(len + 10, 10, 5)
    .rotate(ang, [0, 0]).translate([(ax + bx) / 2, (az + bz) / 2]), Y.linkLo, Y.linkHi);
  for (const [x, z] of [[ax, az], [bx, bz]])
    link = link.cut(inXZ(drawCircle(PIN.fit / 2).translate([x, z]), Y.linkLo - 1, Y.linkHi + 1));
  return link;
}

// Steel pins, for the STEP assembly and the clash check only. They are bought,
// not printed, so they stay out of the FeatureScript and the printed volume.
function buildPins() {
  const out = {};
  const pin = (p, y0, y1) => inXZ(drawCircle(PIN.d / 2).translate(p), y0, y1);
  for (const sx of [-1, 1]) {
    const t = sx > 0 ? 'R' : 'L';
    out[`pinG1${t}`] = pin(G1(sx), Y.plateLoA, Y.plateHiB);
    out[`pinG2${t}`] = pin(G2(sx), Y.plateLoA, Y.plateHiB);
    out[`pinC1${t}`] = pin(C1(sx), Y.plateLoA, Y.plateHiB);
    out[`pinC2${t}`] = pin(C2(sx), Y.plateLoA, Y.plateHiB);
    out[`pinB${t}`]  = pin(rockerPin(sx), Y.linkLoP, Y.linkHi);
    out[`pinS${t}`]  = pin(sliderPin(sx), Y.linkLo, Y.lugHi);
  }
  return out;
}

// =====================================================================
//  PART 4 - slider: Scotch-yoke slot plus two coupler lugs
// =====================================================================
function buildSlider() {
  const { r2, xSlider } = MECH, s = POSE.s;
  const halfX = xSlider + 6;   // must clear the rail inner faces at 24.5
  let slider = inXZ(drawRoundedRectangle(2 * halfX, 2 * r2 + 6, 3).translate([0, s]),
    Y.sliderLo, Y.sliderHi);

  // yoke slot: close fit on the crank pin in Z, full crank excursion in X
  slider = slider.cut(inXZ(
    drawRoundedRectangle(2 * r2 + SERVO.shaftD, SERVO.shaftD + 0.2, 2.5).translate([0, s]),
    Y.sliderLo - 1, Y.sliderHi + 1));

  // coupler lugs hanging down to the link layer, outboard of the slot.
  // Each lug takes the full 151 N link load in bending at its root, so the root
  // gets a 45 deg gusset into the plate underside. 1.0 mm is all it can be: the
  // lug already reaches X 23 and the rail inner faces are at 24.5, so the rails
  // set this radius, not the loft.
  const gus = 1.0;
  for (const sx of [-1, 1]) {
    const [lx, lz] = sliderPin(sx);
    const lug = () => drawCircle(5).translate([lx, lz])
      .fuse(drawRectangle(10, 6).translate([lx, lz + 3]));
    slider = slider.fuse(inXZ(lug(), Y.lugLo, Y.sliderLo + 0.1));
    slider = slider.fuse(loftXZ(lug().offset(gus), lug(), Y.sliderLo - gus, Y.sliderLo));
    slider = slider.cut(inXZ(drawCircle(PIN.fit / 2).translate([lx, lz]),
      Y.lugLo - 1, Y.sliderHi + 1));
  }
  FILLETS.push(`slider lug root 45 deg gusset ${gus} mm (rail-limited)`);

  return slider;
}

// =====================================================================
//  PART 5 - servo mock-up (DS3218MG envelope) and crank
// =====================================================================
function buildServo() {
  let s = inXZ(drawRoundedRectangle(SERVO.bodyX, SERVO.bodyZ, 2).translate([0, MECH.zServo]),
    Y.servoLo, Y.servoHi);
  for (const dz of [-SERVO.tabPitch / 2, SERVO.tabPitch / 2])
    // tabs run back into the case, as on the real part, so the mock-up is one body
    s = s.fuse(inXZ(drawRectangle(SERVO.bodyX, 8.5).translate([0, MECH.zServo + dz - Math.sign(dz) * 1.75]),
      Y.tabLo, Y.tabHi));
  // output boss and splined shaft
  s = s.fuse(inXZ(drawCircle(6).translate([0, MECH.zServo]), Y.servoHi, Y.bossHi));
  s = s.fuse(inXZ(drawCircle(SERVO.shaftD / 2 - 0.1).translate([0, MECH.zServo]),
    Y.bossHi, Y.crankHi));
  return s;
}

function buildCrank() {
  const { r2, zServo } = MECH, phi = POSE.phi;
  const px = r2 * Math.cos(phi * D), pz = zServo + r2 * Math.sin(phi * D);
  const ang = Math.atan2(pz - zServo, px || 1e-9) / D;
  let prof = drawCircle(6).translate([0, zServo])
    .fuse(drawRoundedRectangle(r2 + 10, 10, 4).rotate(ang, [0, 0])
      .translate([px / 2, (zServo + pz) / 2]))
    .fuse(drawCircle(5).translate([px, pz]));

  // Arm breaks out of the R6 hub circle at a half-chord of 5 (the arm's own
  // half-width), fore and aft, so four notches - all nameable exactly.
  const hubC = Math.sqrt(36 - 25);
  const atHub = (r, w) => {
    const [x, z] = polar(r, w, ang);
    return [x, zServo + z];
  };
  prof = fillet2D('crank hub', prof, [2.5, 2, 1.5, 1], c => c.inList(
    [atHub(hubC, 5), atHub(hubC, -5), atHub(-hubC, 5), atHub(-hubC, -5)]));
  prof = fillet2D('crank pin boss', prof, [2, 1.5, 1],
    c => c.inBox([px - 7, pz - 7], [px + 7, pz + 7]));

  let c = inXZ(prof, Y.crankLo, Y.crankHi);
  // bore for the servo output shaft
  c = c.cut(inXZ(drawCircle(SERVO.shaftD / 2).translate([0, zServo]),
    Y.crankLo - 1, Y.crankHi + 1));
  // yoke pin rising into the slider slot
  c = c.fuse(inXZ(drawCircle(SERVO.shaftD / 2).translate([px, pz]), Y.crankHi, Y.sliderHi));
  return c;
}

// =====================================================================
//  exports, for cad/onshape.mjs
// =====================================================================
// Importing this file must not build or write anything, so everything below
// the exports runs only when the file is the entry point.
export const PARAMS = { MECH, H, Y, SERVO, PIN, RAIL, CLV, FIN, D, SWEEP };
export const geom = { G1, G2, C1, C2, rockerPin, sliderPin };
export const builders = {
  body: buildBody, slider: buildSlider, servo: buildServo, crank: buildCrank,
  bellL: () => buildBell(-1),     bellR: () => buildBell(1),
  idlerL: () => buildIdler(-1),   idlerR: () => buildIdler(1),
  linkL: () => buildLink(-1),     linkR: () => buildLink(1),
  fingerL: () => buildFinger(-1), fingerR: () => buildFinger(1),
  padL: () => buildPad(-1),       padR: () => buildPad(1),
};
export const hardware = buildPins;
// Parts that are bought or are not PETG, so they stay out of the printed mass.
export const NOT_PRINTED = new Set(['servo', 'padL', 'padR']);
export const setPose = p => { POSE = p; };
export const filletLog = () => [...new Set(FILLETS)];

const IS_MAIN = !!process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (IS_MAIN) {

// =====================================================================
//  build, report, export
// =====================================================================
const FIXED = ['body', 'servo'];                 // do not move with the pose
const buildAll = () => {
  const o = {};
  for (const [n, b] of Object.entries(builders)) o[n] = b();
  return { ...o, ...buildPins() };
};
const isPin = n => n.startsWith('pin');

console.log(`${OPEN ? 'OPEN' : 'CLOSED'} pose: link angle ${POSE.th.toFixed(2)} deg, slider z ${POSE.s.toFixed(1)}, crank ${POSE.phi} deg`);
console.log(`rocker pin R ${rockerPin(1).map(v => v.toFixed(2))}  carrier pin R ${C1(1).map(v => v.toFixed(2))}\n`);

const parts = buildAll();

console.log('--- bounding boxes and volumes ---');
let printed = 0;
for (const [n, s] of Object.entries(parts)) {
  if (isPin(n)) continue;
  const v = measureVolume(s) / 1000;
  if (!NOT_PRINTED.has(n)) printed += v;
  console.log(`${n.padEnd(8)} ${bbox(s)}  ${v.toFixed(1)} cm3`);
}
console.log(`\nprinted volume ${printed.toFixed(1)} cm3 -> ${(printed * 1.27).toFixed(0)} g solid PETG`);

// The dimension the whole design exists for, MEASURED off the solids rather
// than trusted from the kinematics: slice both pads and read the faces.
const padGap = p => p.padR.boundingBox.bounds[0][0] - p.padL.boundingBox.bounds[1][0];
console.log(`pad-to-pad gap, measured on the solids: ${padGap(parts).toFixed(2)} mm`);

// Achieved fillet radii, not requested ones. NONE means OCC rejected every
// radius offered and that corner is still sharp - go and look at it.
console.log('\n--- fillets achieved (largest radius that fits) ---');
console.log('  ' + [...new Set(FILLETS)].join('\n  '));
FILLETS.length = 0;

// --- interference check: intersect every pair and report any real overlap.
// The yoke pin rides in its slot and each pad sits in its recess; those are
// contacts by design. Everything else, pins included, must be clear.
const EXPECTED = new Set(['slider+crank']);
function clashes(all) {
  const ks = Object.keys(all), hits = [];
  for (let i = 0; i < ks.length; i++)
    for (let j = i + 1; j < ks.length; j++) {
      const a = ks[i], b = ks[j];
      if (isPin(a) && isPin(b)) continue;
      if (EXPECTED.has(`${a}+${b}`)) continue;
      let v = 0, at = '';
      try {
        const x = all[a].clone().intersect(all[b].clone());
        v = measureVolume(x);
        if (v > 1) at = bbox(x);
      } catch { v = 0; }
      if (v > 1) hits.push({ a, b, v, at });
    }
  return hits;
}

console.log('\n--- interference check (intersection volume, mm3) ---');
const h0 = clashes(parts);
for (const h of h0) console.log(`  CLASH ${h.a} / ${h.b}: ${h.v.toFixed(0)} mm3  at ${h.at}`);
console.log(h0.length ? `  ${h0.length} unexpected clash(es)` : '  no unexpected interference');

// --- optional full-stroke interference sweep (node cad/model.mjs --all)
if (process.argv.includes('--all')) {
  console.log('\n--- full-stroke interference sweep ---');
  let bad = 0;
  for (const pose of SWEEP) {
    POSE = pose;
    const all = buildAll();
    for (const n of FIXED) all[n] = parts[n];
    const hits = clashes(all);
    console.log(`  phi ${String(pose.phi).padStart(3)} deg, gap ${padGap(all).toFixed(1).padStart(5)} mm: ` +
      (hits.length ? `CLASH ${hits.map(h => `${h.a}/${h.b} ${h.v.toFixed(0)}`).join(', ')}` : 'clear'));
    bad += hits.length;
  }
  console.log(bad ? `\n  ${bad} clash(es) over the stroke` : '\n  clear through the whole stroke');
  process.exit(bad ? 1 : 0);
}

const sfx = OPEN ? '_open' : '';
const write = async (name, shape) => fs.writeFileSync(path.join(OUT, `${name}${sfx}.step`),
  Buffer.from(await shape.blobSTEP().arrayBuffer()));
// compounds first, from clones: writing a STEP consumes the shape it is given
const asm = makeCompound(Object.values(parts).map(s => s.clone()));
const envelope = bbox(asm);
const pinSet = makeCompound(Object.entries(parts).filter(([n]) => isPin(n)).map(([, s]) => s.clone()));
for (const [n, s] of Object.entries(parts)) if (!isPin(n)) await write(n, s);
await write('pins', pinSet);
await write('assembly', asm);

console.log(`\nwrote ${Object.keys(builders).length} parts + pins + assembly${sfx}.step`);
console.log(`overall envelope ${envelope}`);

} // end IS_MAIN
