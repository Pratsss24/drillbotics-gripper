// =====================================================================
//  Drillbotics gripper - mechanism synthesis + load verification
// =====================================================================
//  Mechanism: servo crank pin -> Scotch yoke slot in a central slider
//             -> two symmetric coupler links -> two jaw levers
//
//   * symmetric by construction: no synchronising gears in the load path
//     (printed PETG gear teeth came out at SF 1.0 and were discarded)
//   * Scotch yoke keeps the slider in the servo shaft plane, so it costs
//     no axial length the way a connecting rod would
//   * dead centre at BOTH ends of travel (phi = +/-90 deg), so the closed
//     pose gets a toggle force boost and holds grip at near-zero torque
//
//  Units: mm, N, MPa, deg unless stated.   Run:  node gripper_calc.js
// =====================================================================

const D = 180 / Math.PI, R = Math.PI / 180;
const g = 9.81;

const PETG = { E: 2000, Sy: 50, Sy_print: 35, rho: 1.27e-3 };  // MPa, g/mm^3
const PAYLOAD = 2.0;        // kg held at the fingertip  (from the brief)
const MU_PAD  = 0.5;        // TPU pad on glass / steel, conservative
const DYN     = 2.0;        // shock factor applied to structure

const Ftip  = PAYLOAD * g;              // 19.62 N
const Fgrip = Ftip / (2 * MU_PAD);      // normal force needed per jaw

// Housing envelope, from the brief ("125 mm body, can change to 80-100 mm")
const BODY_L  = 100;                          // flange face -> front plate
const SERVO   = { L: 40, W: 20, H: 40.5 };    // DS3218MG class
const PCB_END = 46;                           // flange 8 + PCB bay 30 + gap

// ---------------------------------------------------------------- kinematics
const sliderPos = (p, phi) => p.zServo + p.r2 * Math.sin(phi * R);

// Left jaw lever: pivot at (-xPiv, zPiv), rocker pin B at radius r4,
// coupler r3 from B to the LEFT slider pin at (-xSlider, s).
//
// xSlider > 0 moves the two coupler pins outboard onto their own lugs, clear of
// the yoke slot in the middle of the slider. With both links on one centreline
// pin they interfere with that slot, which is why this offset exists.
function jaw(p, s, branch) {
  const Px = -p.xPiv, Pz = p.zPiv;
  const Sx = -p.xSlider;                     // left slider pin x
  const dx = Px - Sx, dz = Pz - s;
  const d = Math.hypot(dx, dz);
  if (d > p.r3 + p.r4 || d < Math.abs(p.r3 - p.r4)) return null;
  const a = (d * d + p.r4 * p.r4 - p.r3 * p.r3) / (2 * d);
  const h = Math.sqrt(Math.max(0, p.r4 * p.r4 - a * a));
  const ux = -dx / d, uz = -dz / d;
  const Bx = Px + a * ux + branch * h * (-uz);
  const Bz = Pz + a * uz + branch * h * (ux);
  const th4 = Math.atan2(Bz - Pz, Bx - Px) * D;
  const c1x = Sx - Bx,  c1z = s - Bz;        // B -> slider pin  (coupler)
  const c2x = Px - Bx,  c2z = Pz - Bz;       // B -> pivot       (rocker)
  let mu = Math.acos((c1x * c2x + c1z * c2z) /
          (Math.hypot(c1x, c1z) * Math.hypot(c2x, c2z))) * D;
  mu = Math.min(mu, 180 - mu);
  return { th4, mu, Bx, Bz };
}

// Fingertip gap, measured FACE TO FACE - the dimension that decides what the
// gripper can actually hold.
//
// The finger sits on the same lever at a fixed offset fOff from the rocker arm,
// so the finger axis points along th4 + fOff and its tip is at
//   left tip x = -xPiv + Lf*cos(thf),   right tip mirrored.
// The gripping face is not on that axis: the blade is BLADE_W deep in the gap
// direction, so each face sits BLADE_W/2 inboard of its axis. Measuring the
// axis endpoints overstates the opening by BLADE_W and lets the two blades
// overlap by that much at full close.
const BLADE_W = 12;                    // finger blade depth at the tip, mm
const gapOf = (p, th4) =>
  2 * (p.xPiv - p.Lf * Math.cos((th4 + p.fOff) * R)) - BLADE_W;

// Sweep the 180 deg of crank travel. Returns the trace, or a failure tag.
function trace(p, branch, N) {
  const tr = [];
  for (let i = 0; i < N; i++) {
    const phi = -90 + 180 * (i / (N - 1));
    const s = sliderPos(p, phi);
    const j = jaw(p, s, branch);
    if (!j) return null;
    tr.push({ phi, s, ...j });
  }
  return tr;
}

// Given a geometry, pick the finger offset analytically: the finger must read
// gap = 0 at whichever end of travel is the closed pose. Four candidates
// (two ends x two arccos branches); keep the one that opens widest.
function evaluate(p0, branch, N) {
  const tr = trace(p0, branch, N);
  if (!tr) return { fail: 'assembly' };
  if (p0.xPiv > p0.Lf) return { fail: 'assembly' };
  // thf that closes the FACES (gap = 0), i.e. axis separation = BLADE_W
  const cosClosed = (p0.xPiv - BLADE_W / 2) / p0.Lf;
  if (Math.abs(cosClosed) > 1) return { fail: 'assembly' };
  const ac = Math.acos(cosClosed) * D;

  // A locked design states fOff directly; synthesis solves for it.
  const offsets = p0.fOff != null
    ? [p0.fOff]
    : [0, tr.length - 1].flatMap(i => [1, -1].map(sg => sg * ac - tr[i].th4));

  let best = null;
  for (const fOff of offsets) {
    const p = { ...p0, fOff };
    let gMin = 1e9, gMax = -1e9;
    for (const t of tr) {
      const gp = gapOf(p, t.th4);
      if (gp < gMin) gMin = gp;
      if (gp > gMax) gMax = gp;
    }
    if (gMin < -0.5) continue;                   // fingers would cross
    // The gap only depends on cos(thf), so a finger pointing BACKWARD along -Z
    // satisfies it just as well as one pointing forward. Reject those: the tip
    // must stay ahead of the pivot.
    const sinMin = Math.min(...tr.map(t => Math.sin((t.th4 + fOff) * R)));
    if (sinMin < 0.35) continue;
    if (!best || gMax > best.gMax) best = { p, fOff, gMin, gMax };
  }
  if (!best) return { fail: 'cross' };
  if (best.gMax < 85) return { fail: 'open', gMax: best.gMax };

  const p = best.p;
  const muMin = Math.min(...tr.map(t => t.mu));
  if (muMin < 40) return { fail: 'mu', muMin };

  // Servo torque to hold Fgrip. Virtual work: T*dphi = 2*Mjaw*dth4
  const Mjaw = Fgrip * p.Lf;
  let Tmax = 0;
  for (let i = 1; i < tr.length - 1; i++) {
    const dth = (tr[i + 1].th4 - tr[i - 1].th4) * R;
    const dph = (tr[i + 1].phi - tr[i - 1].phi) * R;
    const gp  = gapOf(p, tr[i].th4);
    if (gp < 0.35 * best.gMax) Tmax = Math.max(Tmax, 2 * Mjaw * Math.abs(dth / dph));
  }
  if (Tmax > 13 * 98.1) return { fail: 'torque', Tmax };

  const sHi = Math.max(...tr.map(t => t.s)), sLo = Math.min(...tr.map(t => t.s));
  if (sHi > BODY_L - 6 || sLo < PCB_END + 4) return { fail: 'env' };

  // The rocker pin must stay OUTBOARD of the mechanism bay walls.
  //
  // An inboard pin looks more compact but makes the coupler links sweep across
  // the centreline at a height inside the servo's 40.5 mm body - they collide
  // with the servo, and no Y layer ordering fixes it. Keeping the pin outboard
  // puts both links wholly outside a narrow (32 mm) mechanism bay, which also
  // leaves room to guide the slider on rails above them.
  const bxAbs = tr.map(t => Math.abs(t.Bx));
  if (Math.min(...bxAbs) < 24) return { fail: 'inboard' };
  if (Math.max(...bxAbs) > 46) return { fail: 'toowide' };

  return { tr, p, branch, muMin, Tmax, Mjaw, oMin: best.gMin, oMax: best.gMax, sHi, sLo };
}

// --------------------------------------------------------------- synthesis
const rej = {};
const bump = k => rej[k] = (rej[k] || 0) + 1;
const rng = (a, b, st) => { const o = []; for (let v = a; v <= b; v += st) o.push(v); return o; };

function search(grid, N) {
  const out = [];
  for (const xPiv    of grid.xPiv)
  for (const zPiv    of grid.zPiv)
  for (const Lf      of grid.Lf)
  for (const r2      of grid.r2)
  for (const r3      of grid.r3)
  for (const r4      of grid.r4)
  for (const zServo  of grid.zServo)
  for (const xSlider of grid.xSlider)
  for (const branch of [1, -1]) {
    if (zServo - SERVO.L / 2 < PCB_END + 2) { bump('fit'); continue; }
    if (zServo + SERVO.L / 2 > BODY_L - 4)  { bump('fit'); continue; }
    if (r4 > zPiv - BODY_L + 20)            { bump('fit'); continue; }
    // the coupler lug must clear the yoke slot (half length r2 + 3 mm pin)
    if (xSlider && xSlider < r2 + 8)        { bump('fit'); continue; }
    const e = evaluate({ Lf, xPiv, zPiv, r2, r3, r4, zServo, xSlider }, branch, N);
    if (e.fail) { bump(e.fail); continue; }
    bump('pass');
    out.push(e);
  }
  return out;
}

// The design that came out of the sweep, rounded to CAD-friendly values.
// Re-run the sweep that produced it with:  node gripper_calc.js --search
const LOCKED = {
  xPiv: 17, zPiv: 104, Lf: 80,
  r2: 9, r3: 22, r4: 24,
  zServo: 72, xSlider: 18,   // fOff is solved exactly, not rounded
};
const LOCKED_BRANCH = -1;

let W;
if (process.argv.includes('--search')) {
  let hits = search({
    xPiv:    rng(16, 26, 2),
    zPiv:    rng(102, 118, 4),
    Lf:      rng(70, 90, 5),
    r2:      rng(8, 18, 2),
    r3:      rng(18, 42, 3),
    r4:      rng(10, 26, 2),
    zServo:  rng(68, 76, 2),
    xSlider: [12, 14, 16, 18],
  }, 25);

  console.log('stage 1 (coarse, 25 samples):', JSON.stringify(rej));
  console.log(`survivors: ${hits.length}\n`);
  if (!hits.length) { console.log('no feasible design - relax a constraint'); process.exit(1); }

  // refine around the 30 lowest-torque coarse hits, full 181 samples
  hits.sort((a, b) => a.Tmax - b.Tmax);
  const refined = [], seen = new Set();
  for (const c of hits.slice(0, 30)) {
    const b = c.p;
    for (const dx of [-1, 0, 1]) for (const dz of [-2, 0, 2]) for (const d2 of [-1, 0, 1])
    for (const d3 of [-1, 0, 1]) for (const d4 of [-1, 0, 1]) for (const ds of [-1, 0, 1]) {
      const q = { Lf: b.Lf, xPiv: b.xPiv + dx, zPiv: b.zPiv + dz, r2: b.r2 + d2,
                  r3: b.r3 + d3, r4: b.r4 + d4, zServo: b.zServo + ds,
                  xSlider: b.xSlider };
      const key = Object.values(q).join(',') + c.branch;
      if (seen.has(key)) continue;
      seen.add(key);
      if (q.zServo - SERVO.L / 2 < PCB_END + 2) continue;
      if (q.zServo + SERVO.L / 2 > BODY_L - 4)  continue;
      if (q.r4 > q.zPiv - BODY_L + 20)          continue;
      if (q.xSlider < q.r2 + 8)                 continue;
      const e = evaluate(q, c.branch, 181);
      if (!e.fail) refined.push(e);
    }
  }
  console.log(`stage 2 (refined, 181 samples): ${refined.length} feasible\n`);
  const pool = refined.length ? refined : hits;

  // prefer low servo torque, then a compact pivot and a wide opening
  pool.sort((a, b) =>
    (a.Tmax / 98.1 + 0.05 * (a.p.zPiv - BODY_L) - 0.02 * a.oMax) -
    (b.Tmax / 98.1 + 0.05 * (b.p.zPiv - BODY_L) - 0.02 * b.oMax));

  console.log('=== TOP CANDIDATES ===');
  console.log(' xPiv zPiv  Lf  r2  r3  r4 zSrv xSld  fOff br |   gap mm  | muMin | T kgf.cm');
  for (const c of pool.slice(0, 10)) {
    const q = c.p;
    console.log(
      `  ${String(q.xPiv).padStart(2)}  ${String(q.zPiv).padStart(3)}  ${String(q.Lf).padStart(2)}  ` +
      `${String(q.r2).padStart(2)}  ${String(q.r3).padStart(2)}  ${String(q.r4).padStart(2)}  ` +
      `${String(q.zServo).padStart(2)}  ${String(q.xSlider).padStart(2)}  ${q.fOff.toFixed(0).padStart(4)}  ${c.branch > 0 ? '+1' : '-1'} | ` +
      `${c.oMin.toFixed(1)}-${c.oMax.toFixed(0)}`.padStart(9) + ` | ` +
      `${c.muMin.toFixed(0)}`.padStart(5) + ` | ${(c.Tmax / 98.1).toFixed(1)}`);
  }
  W = pool[0];
} else {
  W = evaluate(LOCKED, LOCKED_BRANCH, 181);
  if (W.fail) { console.log('LOCKED design is infeasible:', W.fail); process.exit(1); }
  console.log('Evaluating the locked design (pass --search to re-run the sweep).');
}

const p = W.p;
const line = s => console.log(s);

line('\n================= SELECTED DESIGN =================');
line(`jaw pivot            = (+/-${p.xPiv}, z ${p.zPiv}) mm from flange centre`);
line(`finger length Lf     = ${p.Lf} mm      (pivot -> fingertip)`);
line(`finger offset fOff   = ${p.fOff.toFixed(3)} deg   (finger axis vs rocker arm)`);
line(`crank radius r2      = ${p.r2} mm      (servo pin, Scotch-yoke)`);
line(`coupler link r3      = ${p.r3} mm  x2  (slider pin -> jaw lever pin)`);
line(`jaw rocker r4        = ${p.r4} mm      (pivot -> coupler pin)`);
line(`servo shaft          = z ${p.zServo} mm, on centreline`);
line(`slider travel        = z ${W.sLo.toFixed(1)} .. ${W.sHi.toFixed(1)} mm  ` +
     `(stroke ${(W.sHi - W.sLo).toFixed(1)} mm = 2*r2)`);

line('\n--- performance ---');
line(`fingertip gap        : ${W.oMin.toFixed(1)} -> ${W.oMax.toFixed(1)} mm`);
line(`jaw lever swing      : ${Math.min(...W.tr.map(t=>t.th4)).toFixed(1)} -> ` +
     `${Math.max(...W.tr.map(t=>t.th4)).toFixed(1)} deg`);
line(`servo travel         : 180 deg (-90 .. +90), one standard half-turn`);
line(`min transmission ang : ${W.muMin.toFixed(1)} deg   (>40 deg healthy)`);
line(`servo torque, worst  : ${(W.Tmax/98.1).toFixed(1)} kgf.cm -> DS3218MG 20 kgf.cm, ` +
     `SF ${(20/(W.Tmax/98.1)).toFixed(2)}`);

// stroke table for the CAD / firmware
line('\n--- gap vs servo angle (for CAD poses and servo trim) ---');
line('  phi deg | slider z | jaw deg | gap mm | mu deg');
for (const t of W.tr.filter((_, i) => i % 20 === 0))
  line(`   ${t.phi.toFixed(0).padStart(5)}  |  ${t.s.toFixed(1).padStart(6)}  | ` +
       `${t.th4.toFixed(1).padStart(6)}  | ${gapOf(p, t.th4).toFixed(1).padStart(5)}  | ${t.mu.toFixed(0).padStart(5)}`);

// ====================================================== load path
const loaded = W.tr.filter(t => gapOf(p, t.th4) < 0.35 * W.oMax);
const worst  = loaded.reduce((a, b) => (a.mu < b.mu ? a : b));
const Fcoupler = (W.Mjaw / p.r4) / Math.sin(worst.mu * R);
const Fslider  = 2 * Fcoupler * Math.cos(worst.mu * R);

line('\n=== LOAD PATH ===');
line(`grip force per jaw   : ${Fgrip.toFixed(1)} N   (${PAYLOAD} kg / 2 jaws / mu ${MU_PAD})`);
line(`jaw moment at pivot  : ${W.Mjaw.toFixed(0)} N.mm`);
line(`coupler axial (x${DYN})  : ${(Fcoupler*DYN).toFixed(0)} N   at mu = ${worst.mu.toFixed(0)} deg`);
line(`slider axial (x${DYN})   : ${(Fslider*DYN).toFixed(0)} N`);

const LINK = { b: 10, h: 5 };
const Pcr = Math.PI**2 * PETG.E * (LINK.b * LINK.h**3 / 12) / p.r3**2;
const sLink = Fcoupler * DYN / (LINK.b * LINK.h);
line(`\ncoupler link ${LINK.b} x ${LINK.h} mm, L = ${p.r3} mm:`);
line(`  Euler buckling Pcr : ${Pcr.toFixed(0)} N    SF ${(Pcr/(Fcoupler*DYN)).toFixed(1)}`);
line(`  direct stress      : ${sLink.toFixed(2)} MPa  SF ${(PETG.Sy_print/sLink).toFixed(1)}`);

// ====================================================== finger stresses
const FIN = { t: 12, dRoot: 18, dTip: 12 };
const cant = (F, L, b, h) => ({
  sigma: F * L / (b*h*h/6),
  defl:  F * L**3 / (3 * PETG.E * (b*h*h*h/12)),
});
const Fd = Ftip * DYN;
const ip = cant(Fd, p.Lf, FIN.t, FIN.dRoot);
const op = cant(Fd, p.Lf, FIN.dRoot, FIN.t);
line(`\n=== FINGER  (root ${FIN.t} x ${FIN.dRoot} mm, tapering to ${FIN.dTip} mm) ===`);
line(`design load          : ${Ftip.toFixed(2)} N x ${DYN} shock = ${Fd.toFixed(1)} N at the tip`);
line(`in-plane  (grip dir) : ${ip.sigma.toFixed(2)} MPa  SF ${(PETG.Sy_print/ip.sigma).toFixed(1)}  ` +
     `tip defl ${ip.defl.toFixed(2)} mm`);
line(`out-of-plane (worst) : ${op.sigma.toFixed(2)} MPa  SF ${(PETG.Sy_print/op.sigma).toFixed(1)}  ` +
     `tip defl ${op.defl.toFixed(2)} mm`);
line(`allowable            : ${PETG.Sy_print} MPa (printed PETG, ~70% of ${PETG.Sy} MPa bulk)`);

// ====================================================== pivot pin
const PIN = { d: 5, tauAllow: 200, bossLen: 12 };
const Rpin  = Math.hypot(Fd, Fcoupler * DYN);
const tau   = Rpin / (2 * Math.PI * PIN.d**2 / 4);
const pBear = Rpin / (PIN.d * PIN.bossLen);
line('\n=== PIVOT PIN  (O5 A2 stainless, double shear) ===');
line(`resultant load       : ${Rpin.toFixed(0)} N`);
line(`pin shear            : ${tau.toFixed(1)} MPa   SF ${(PIN.tauAllow/tau).toFixed(0)}`);
line(`PETG boss bearing    : ${pBear.toFixed(2)} MPa  SF ${(PETG.Sy_print/pBear).toFixed(1)}  ` +
     `(O${PIN.d} x ${PIN.bossLen} mm)`);

// ====================================================== flange
const FL = { pattern: 56, At: 8.78 };            // M4 tensile stress area
const arm = p.zPiv + p.Lf;
const Mfl = Fd * arm;
const Fbolt = Mfl / FL.pattern;                  // couple taken by 2 bolts
line(`\n=== FLANGE  (8 mm plate, 4x M4 on a ${FL.pattern} mm square) ===`);
line(`overhung moment      : ${(Mfl/1000).toFixed(1)} N.m  (${Fd.toFixed(0)} N at ${arm} mm reach)`);
line(`worst bolt tension   : ${Fbolt.toFixed(0)} N -> ${(Fbolt/FL.At).toFixed(1)} MPa  ` +
     `SF ${(640/(Fbolt/FL.At)).toFixed(0)} on A2-70`);
line(`flange root bending  : governing PETG section - verify in ANSYS`);

// ====================================================== mass
// Taken from the CAD solid volume, not from an envelope formula. The analytic
// estimate that used to sit here was out by more than 2x: it ignored how much
// material the solid 8 mm flange and the front structure actually carry.
const CAD_VOL = 135.7;            // cm3 of printed parts, reported by cad/model.mjs
const INFILL  = 0.85;             // 5 perimeters + 40% gyroid, mostly thin walls
const mSolid  = CAD_VOL * PETG.rho * 1000;
line('\n=== MASS (from CAD solid volume) ===');
line(`printed volume       : ${CAD_VOL.toFixed(1)} cm3 -> ${mSolid.toFixed(0)} g if solid`);
line(`as printed (~${(INFILL * 100).toFixed(0)}% dense): ~${(mSolid * INFILL).toFixed(0)} g`);
line(`+ servo 60 g, pins / bolts / pads ~30 g`);
line(`gripper total        : ~${(mSolid * INFILL + 90).toFixed(0)} g`);

// ====================================================== summary
const SFs = {
  'finger root (out-of-plane)': PETG.Sy_print / op.sigma,
  'coupler buckling':           Pcr / (Fcoupler * DYN),
  'coupler direct':             PETG.Sy_print / sLink,
  'pivot boss bearing':         PETG.Sy_print / pBear,
};
line('\n================= GOVERNING RESULTS =================');
line(`gap ${W.oMin.toFixed(0)}-${W.oMax.toFixed(0)} mm | servo ${(W.Tmax/98.1).toFixed(1)} kgf.cm ` +
     `(SF ${(20/(W.Tmax/98.1)).toFixed(2)} on DS3218MG) | min mu ${W.muMin.toFixed(0)} deg`);
for (const [k, v] of Object.entries(SFs).sort((a,b) => a[1]-b[1]))
  line(`  SF ${v.toFixed(1).padStart(5)}  ${k}`);
line(`\nlowest printed-part SF = ${Math.min(...Object.values(SFs)).toFixed(1)}  -> confirm in ANSYS`);
