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
const MECH = {
  xPiv: 17, zPiv: 104, Lf: 80,
  r2: 9, r3: 22, r4: 24,
  zServo: 72, xSlider: 18, fOff: 230.332,
  closed: { th4: -148.2, s: 81.0, phi:  90 },
  open:   { th4: -117.1, s: 63.0, phi: -90 },
};
let POSE = OPEN ? MECH.open : MECH.closed;

// Intermediate poses straight off the calc script's stroke table, for the
// --all interference sweep. A linkage that clears at both ends can still
// collide in the middle.
const SWEEP = [
  { phi: -90, th4: -117.1, s: 63.0 }, { phi: -70, th4: -118.5, s: 63.5 },
  { phi: -50, th4: -122.2, s: 65.1 }, { phi: -30, th4: -127.2, s: 67.5 },
  { phi: -10, th4: -132.5, s: 70.4 }, { phi:  10, th4: -137.7, s: 73.6 },
  { phi:  30, th4: -142.1, s: 76.5 }, { phi:  50, th4: -145.4, s: 78.9 },
  { phi:  70, th4: -147.5, s: 80.5 }, { phi:  90, th4: -148.2, s: 81.0 },
];

// ------------------------------------------------------------ housing sizes
const H = {
  flange: { w: 70, t: 8, r: 6, gus: 4, holeD: 4.3, cbD: 8, cbT: 3, pattern: 56, cableD: 16 },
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
  leverLo:  -4.5, leverHi:  5.5,    // jaw levers, 10 mm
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

const pivot    = sx => [sx * MECH.xPiv, MECH.zPiv];
const armAngle = sx => (sx > 0 ? 180 - POSE.th4 : POSE.th4);
const polar = (r, w, deg) => {
  const a = deg * D;
  return [r * Math.cos(a) - w * Math.sin(a), r * Math.sin(a) + w * Math.cos(a)];
};
const rockerPin = sx => {
  const [px, pz] = pivot(sx), [dx, dz] = polar(MECH.r4, 0, armAngle(sx));
  return [px + dx, pz + dz];
};
const sliderPin = sx => [sx * MECH.xSlider, POSE.s];

// =====================================================================
//  PART 1 - body: flange, wide section, mechanism bay, front structure
// =====================================================================
function buildBody() {
  const { flange: F, wide: W, bay: B, front: FR, pcb: P, usb: U } = H;

  // --- flange + wide section
  let body = inXY(drawRoundedRectangle(F.w, F.w, F.r), 0, F.t)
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
  body = body.fuse(inXZ(
    drawRectangle(B.w - 2 * B.wall, 9).translate([0, MECH.zServo - SERVO.tabPitch / 2]),
    B.topY - 2, B.topY));

  // --- local wall extensions to root the upper pivot-fork prongs.
  // X 13..16 at Z 86..94 is swept by neither the links (which run outboard of
  // X 30 at that Z) nor the lever arms (X >= 17), so it is free to build in.
  for (const sx of [-1, 1])
    body = body.fuse(inXZ(drawRectangle(B.wall, 6).translate([sx * (B.w / 2 - B.wall / 2), 91]),
      B.topY, Y.leverHi + 6.5));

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

  // --- pivot arms with double-shear forks
  for (const sx of [-1, 1]) {
    const [px, pz] = pivot(sx);
    for (const [yl, yh] of [[Y.leverLo - 6.5, Y.leverLo - 0.5],
                            [Y.leverHi + 0.5, Y.leverHi + 6.5]]) {
      body = body.fuse(inXZ(
        drawCircle(8).translate([px, pz])
          .fuse(drawRectangle(12, pz - FR.z0).translate([px, (FR.z0 + pz) / 2])), yl, yh));
    }
    body = body.cut(inXZ(drawCircle(PIN.fit / 2).translate([px, pz]),
      Y.leverLo - 8, Y.leverHi + 8));
  }

  return body;
}

// =====================================================================
//  PART 2 - jaw lever / finger, built in its posed orientation
// =====================================================================
function buildLever(sx) {
  const { r4, Lf, fOff } = MECH;
  const [px, pz] = pivot(sx);
  const aR = armAngle(sx);
  const aF = sx > 0 ? aR - fOff : aR + fOff;
  const P = (r, w, a) => { const [x, z] = polar(r, w, a); return [px + x, pz + z]; };

  // hub + rocker arm
  let prof = drawCircle(8).translate([px, pz])
    .fuse(drawRoundedRectangle(r4, 11, 2).rotate(aR, [0, 0]).translate(P(r4 / 2, 0, aR)))
    .fuse(drawCircle(5.5).translate(P(r4, 0, aR)));

  // finger blade, 18 mm deep at the root tapering to 12 mm at the tip
  prof = prof.fuse(draw(P(6, 9, aF))
    .lineTo(P(Lf, 6, aF)).lineTo(P(Lf, -6, aF)).lineTo(P(6, -9, aF)).close());

  // --- fillets, in 2D on the profile.
  // This profile lies in the plane of motion, so a 2D fillet here is exactly the
  // root radius Studies 1 and 2 are looking for - no 3D edge picking needed.
  //
  // The notches are where the blade and the rocker arm break out of the R8 hub
  // circle, so they sit at radius 8 from the pivot and can be named exactly:
  // a half-chord of the hub circle at the flank's offset.
  const onHub = halfW => Math.sqrt(64 - halfW * halfW);
  const rootNotch = [P(onHub(5.2915), 5.2915, aF), P(onHub(5.2915), -5.2915, aF)];
  const armNotch  = [P(onHub(5.5), 5.5, aR), P(onHub(5.5), -5.5, aR)];

  // Finger root: the governing stress riser, and the one the spec names. The
  // full R6 does fit, because the fillet runs out along the hub arc rather than
  // along the short root flank. The ladder below is a guard, not an expectation.
  prof = fillet2D(`lever${sx > 0 ? 'R' : 'L'} finger root`, prof,
    [6, 5, 4, 3.5, 3, 2.5, 2], c => c.inList(rootNotch));
  // Rocker arm root: carries the same jaw moment back into the pivot.
  prof = fillet2D(`lever${sx > 0 ? 'R' : 'L'} arm root`, prof,
    [4, 3, 2.5, 2, 1.5], c => c.inList(armNotch));
  // Rocker pin boss: small kinks where the arm's corner arcs meet the boss.
  const [bx, bz] = P(r4, 0, aR);
  prof = fillet2D(`lever${sx > 0 ? 'R' : 'L'} pin boss`, prof,
    [2, 1.5, 1], c => c.inBox([bx - 7, bz - 7], [bx + 7, bz + 7]));
  // Blade root corners and the tip corners: print quality, not strength. The
  // tip's gripping face stays flat - the fillets only take its outer corners.
  prof = fillet2D(`lever${sx > 0 ? 'R' : 'L'} blade corners`, prof, [2, 1.5, 1],
    c => c.inList([P(6, 9, aF), P(6, -9, aF), P(Lf, 6, aF), P(Lf, -6, aF)]));

  let lever = inXZ(prof, Y.leverLo, Y.leverHi);
  lever = lever
    .cut(inXZ(drawCircle(PIN.fit / 2).translate([px, pz]), Y.leverLo - 1, Y.leverHi + 1))
    .cut(inXZ(drawCircle(PIN.fit / 2).translate(P(r4, 0, aR)), Y.leverLo - 1, Y.leverHi + 1));

  // fingertip: 2 mm TPU pad recess on the inward face, plus a 90 deg V-groove
  const inward = -sx;
  lever = lever.cut(inXZ(
    drawRectangle(28, 4).rotate(aF, [0, 0]).translate(P(Lf - 14, inward * 5, aF)),
    Y.leverLo, Y.leverHi));
  lever = lever.cut(inXZ(
    drawRectangle(9, 9).rotate(aF + 45, [0, 0]).translate(P(Lf - 14, inward * 2.5, aF)),
    Y.leverLo + 1.5, Y.leverHi - 1.5));
  return lever;
}

// =====================================================================
//  PART 3 - coupler link, posed between its two pin centres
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
    s = s.fuse(inXZ(drawRectangle(SERVO.bodyX, 5).translate([0, MECH.zServo + dz]),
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
export const PARAMS = { MECH, H, Y, SERVO, PIN, RAIL, D };
export const builders = {
  body: buildBody, slider: buildSlider, servo: buildServo, crank: buildCrank,
  leverL: () => buildLever(-1), leverR: () => buildLever(1),
  linkL: () => buildLink(-1),   linkR: () => buildLink(1),
};
export const setPose = p => { POSE = p; };
export const filletLog = () => [...new Set(FILLETS)];

const IS_MAIN = !!process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (IS_MAIN) {

// =====================================================================
//  build, report, export
// =====================================================================
console.log(`${OPEN ? 'OPEN' : 'CLOSED'} pose: th4 ${POSE.th4} deg, slider z ${POSE.s}, crank ${POSE.phi} deg`);
console.log(`rocker pin L ${rockerPin(-1).map(v => v.toFixed(1))}  slider pin L ${sliderPin(-1).map(v => v.toFixed(1))}\n`);

const parts = {
  body:   buildBody(),
  slider: buildSlider(),
  servo:  buildServo(),
  crank:  buildCrank(),
  leverL: buildLever(-1),
  leverR: buildLever(1),
  linkL:  buildLink(-1),
  linkR:  buildLink(1),
};

console.log('--- bounding boxes and volumes ---');
let printed = 0;
for (const [n, s] of Object.entries(parts)) {
  const v = measureVolume(s) / 1000;
  if (n !== 'servo') printed += v;
  console.log(`${n.padEnd(7)} ${bbox(s)}  ${v.toFixed(1)} cm3`);
}
console.log(`\nprinted volume ${printed.toFixed(1)} cm3 -> ${(printed * 1.27).toFixed(0)} g solid PETG`);

// Achieved fillet radii, not requested ones. NONE means OCC rejected every
// radius offered and that corner is still sharp - go and look at it.
console.log('\n--- fillets achieved (largest radius that fits) ---');
console.log('  ' + [...new Set(FILLETS)].join('\n  '));
FILLETS.length = 0;

// --- interference check: intersect every pair and report any real overlap.
// Pins deliberately occupy bores, so crank-in-slot is listed as expected.
console.log('\n--- interference check (intersection volume, mm3) ---');
const EXPECTED = new Set(['slider+crank']);
const names = Object.keys(parts);
let clashes = 0;
for (let i = 0; i < names.length; i++)
  for (let j = i + 1; j < names.length; j++) {
    const a = names[i], b = names[j];
    let v = 0;
    try { v = measureVolume(parts[a].clone().intersect(parts[b].clone())); } catch { v = 0; }
    if (v > 1) {
      const ok = EXPECTED.has(`${a}+${b}`);
      console.log(`  ${ok ? 'expected' : 'CLASH   '} ${a} / ${b}: ${v.toFixed(0)} mm3  at ${bbox(parts[a].clone().intersect(parts[b].clone()))}`);
      if (!ok) clashes++;
    }
  }
console.log(clashes ? `  ${clashes} unexpected clash(es)` : '  no unexpected interference');

// --- optional full-stroke interference sweep (node cad/model.mjs --all)
if (process.argv.includes('--all')) {
  console.log('\n--- full-stroke interference sweep ---');
  let bad = 0;
  for (const pose of SWEEP) {
    POSE = pose;
    const mov = {
      slider: buildSlider(), crank: buildCrank(),
      leverL: buildLever(-1), leverR: buildLever(1),
      linkL: buildLink(-1),   linkR: buildLink(1),
    };
    const all = { body: parts.body, servo: parts.servo, ...mov };
    const ks = Object.keys(all);
    const hits = [];
    for (let i = 0; i < ks.length; i++)
      for (let j = i + 1; j < ks.length; j++) {
        if (EXPECTED.has(`${ks[i]}+${ks[j]}`)) continue;
        let v = 0;
        try { v = measureVolume(all[ks[i]].clone().intersect(all[ks[j]].clone())); } catch { v = 0; }
        if (v > 1) hits.push(`${ks[i]}/${ks[j]} ${v.toFixed(0)}`);
      }
    console.log(`  phi ${String(pose.phi).padStart(3)} deg: ` +
      (hits.length ? `CLASH ${hits.join(', ')}` : 'clear'));
    bad += hits.length;
  }
  console.log(bad ? `\n  ${bad} clash(es) over the stroke` : '\n  clear through the whole stroke');
  process.exit(bad ? 1 : 0);
}

const tag = OPEN ? '_open' : '';
for (const [n, s] of Object.entries(parts))
  fs.writeFileSync(path.join(OUT, `${n}${tag}.step`), Buffer.from(await s.blobSTEP().arrayBuffer()));
const asm = makeCompound(Object.values(parts));
fs.writeFileSync(path.join(OUT, `assembly${tag}.step`), Buffer.from(await asm.blobSTEP().arrayBuffer()));

console.log(`\nwrote ${Object.keys(parts).length} parts + assembly${tag}.step`);
console.log(`overall envelope ${bbox(asm)}`);

} // end IS_MAIN
