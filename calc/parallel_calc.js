// =====================================================================
//  Drillbotics gripper Rev D - parallel-finger linkage synthesis + loads
// =====================================================================
//  Mechanism: servo crank pin -> Scotch yoke slider (unchanged from Rev C)
//             -> coupler link -> bell-crank (inner parallelogram link)
//             + idler link -> finger carrier that TRANSLATES, never rotates.
//
//  Topology borrowed from the arm1.0 reference gripper (REFERENCE_ARM1.md):
//  bell-crank + idler on a two-plate clevis, jaws staying parallel. The lead
//  screw is replaced by the Rev C servo + Scotch yoke.
//
//  Right-hand side is computed (x > 0); the left is its mirror.
//  Angles are measured from +Z (forward) toward +X (outboard).
//  Units: mm, N, MPa, deg.   Run: node calc/parallel_calc.js [--search]
// =====================================================================
import { pathToFileURL } from 'url';

const D = 180 / Math.PI, R = Math.PI / 180, g = 9.81;
const PETG = { E: 2000, Sy: 50, Sy_print: 35 };
const PAYLOAD = 2.0, MU_PAD = 0.5, DYN = 2.0;
const Ftip = PAYLOAD * g, Fgrip = Ftip / (2 * MU_PAD);

// fixed by the Rev C body, which is kept
export const FIX = { zServo: 72, xs: 18, pitch: 20, linkW: 12, xcClosed: 9, faceGap: 0.1 };
const RELAX = new Set((process.env.RELAX ?? '').split(','));
const LPMAX = +(process.env.LPMAX ?? 70);

// ---- kinematics -----------------------------------------------------
// Rocker pin B is on a circle r4 about G1 and r3 about the slider pin S.
function rockerPin(p0, s, branch) {
  const p = { ...p0, xg: p0.xg + (p0.outer ? FIX.pitch : 0) };
  const dx = FIX.xs - p.xg, dz = s - p.zg, d = Math.hypot(dx, dz);
  if (d > p.r3 + p.r4 || d < Math.abs(p.r3 - p.r4)) return null;
  const a = (d * d + p.r4 * p.r4 - p.r3 * p.r3) / (2 * d);
  const h = Math.sqrt(Math.max(0, p.r4 * p.r4 - a * a));
  const ux = dx / d, uz = dz / d;
  const Bx = p.xg + a * ux + branch * h * (-uz), Bz = p.zg + a * uz + branch * h * ux;
  const ang = Math.atan2(Bx - p.xg, Bz - p.zg) * D;         // from +Z toward +X
  const c1x = FIX.xs - Bx, c1z = s - Bz, c2x = p.xg - Bx, c2z = p.zg - Bz;
  const mu = Math.acos((c1x * c2x + c1z * c2z) / (Math.hypot(c1x, c1z) * Math.hypot(c2x, c2z))) * D;
  return { Bx, Bz, ang, mu: Math.min(mu, 180 - mu) };
}

export function evaluate(p, branch, N = 181) {
  const tr = [];
  for (let i = 0; i < N; i++) {
    const phi = -90 + 180 * i / (N - 1), s = FIX.zServo + p.r2 * Math.sin(phi * R);
    const b = rockerPin(p, s, branch);
    if (!b) return { fail: 'assembly' };
    tr.push({ phi, s, ...b });
  }
  // unwrap and require a monotonic rocker
  for (let i = 1; i < N; i++) {
    while (tr[i].ang - tr[i - 1].ang > 180) tr[i].ang -= 360;
    while (tr[i].ang - tr[i - 1].ang < -180) tr[i].ang += 360;
  }
  const sgn = Math.sign(tr[N - 1].ang - tr[0].ang);
  for (let i = 1; i < N; i++) if ((tr[i].ang - tr[i - 1].ang) * sgn < -1e-9) return { fail: 'reverses' };

  // Closed pose puts the carrier pin at xcClosed. Either stroke end may be the
  // closed one; beta (bell-crank angle, rocker arm vs link) follows from it.
  const thC = Math.asin((FIX.xcClosed - p.xg) / p.Lp) * D;
  let best = null;
  for (const closedIdx of [0, N - 1]) {
    const openIdx = N - 1 - closedIdx;
    const beta = p.beta ?? tr[closedIdx].ang - thC;
    const th = tr.map(t => t.ang - beta);
    const thO = th[openIdx];
    if (thO < th[closedIdx]) continue;                       // must open outward
    const gap = th.map(t => 2 * p.Lp * (Math.sin(t * R) - Math.sin(thC * R)) + FIX.faceGap);
    if (Math.abs(gap[closedIdx] - FIX.faceGap) > 0.05) continue;
    if (!best || gap[openIdx] > best.gapOpen)
      best = { beta, th, gap, gapOpen: gap[openIdx], thC: th[closedIdx], thO, closedIdx };
  }
  if (!best) return { fail: 'direction' };
  if (best.gapOpen < 85) return { fail: 'open' };
  if (best.gapOpen > 92) { if (!RELAX.has('overopen')) return { fail: 'overopen' }; };
  const thMax = Math.max(...best.th.map(Math.abs));
  // the two parallel links close up on each other as they swing
  if (FIX.pitch * Math.cos(thMax * R) < FIX.linkW + 1.5) { if (!RELAX.has('linkgap')) return { fail: 'linkgap' }; };

  const muMin = Math.min(...tr.map(t => t.mu));
  if (muMin < 40) { if (!RELAX.has('mu')) return { fail: 'mu' }; };

  // packaging, all inherited from the Rev C body
  const G2x = p.outer ? p.xg : p.xg + FIX.pitch;   // the hub that is NOT the bell-crank
  for (const t of tr) {
    if (t.Bx < 24) { if (!RELAX.has('inboard')) return { fail: 'inboard' }; };               // links pass outside the bay
    if (t.Bx > 44) { if (!RELAX.has('toowide')) return { fail: 'toowide' }; };
    if (t.Bz > p.zg - 14.5) { if (!RELAX.has('underplate')) return { fail: 'underplate' }; };   // coupler stays behind the top plate
    if (t.Bz < 62) { if (!RELAX.has('taper')) return { fail: 'taper' }; };
    if (Math.hypot(t.Bx - G2x, t.Bz - p.zg) < 14.5) { if (!RELAX.has('idlerhub')) return { fail: 'idlerhub' }; }
    if (RELAX.has('idlerhub')) {
      // raised top plate: pins run full height, so the rocker arm and the
      // coupler must clear both pivot PINS rather than the idler hub
      const seg = (ax, az, bx, bz, px, pz) => { const vx = bx - ax, vz = bz - az;
        const u = Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / (vx * vx + vz * vz)));
        return Math.hypot(ax + u * vx - px, az + u * vz - pz); };
      if (seg(p.xg, p.zg, t.Bx, t.Bz, G2x, p.zg) < 9) return { fail: 'pinRocker' };
      if (seg(FIX.xs, t.s, t.Bx, t.Bz, G2x, p.zg) < 8.5) return { fail: 'pinCoupler' };
      if (seg(FIX.xs, t.s, t.Bx, t.Bz, p.xg, p.zg) < 13.5) return { fail: 'hubCoupler' };
    };
  }

  // servo torque by virtual work, over the WHOLE stroke: T dphi = 2 F dx
  let Tmax = 0;
  for (let i = 1; i < N - 1; i++) {
    const dth = (best.th[i + 1] - best.th[i - 1]) * R, dph = (tr[i + 1].phi - tr[i - 1].phi) * R;
    Tmax = Math.max(Tmax, 2 * Fgrip * p.Lp * Math.cos(best.th[i] * R) * Math.abs(dth / dph));
  }
  if (Tmax > 13 * 98.1) return { fail: 'torque' };
  return { p: { ...p, beta: best.beta }, branch, tr, ...best, muMin, Tmax };
}

// ---- locked design ----------------------------------------------------
export const LOCKED = { xg: 23, zg: 112, Lp: 74, r2: 9, r3: 29, r4: 24, branch: 1 };

const IS_MAIN = !!process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
const rng = (a, b, st) => { const o = []; for (let v = a; v <= b + 1e-9; v += st) o.push(v); return o; };

let W;
if (IS_MAIN && process.argv.includes('--search')) {
  const rej = {}, hits = [];
  for (const xg of rng(17, 23, 1)) for (const zg of rng(106, 118, 2)) for (const Lp of rng(+(process.env.LPMIN ?? 45), LPMAX, +(process.env.LPSTEP ?? 5)))
  for (const r2 of [9, 10]) for (const r3 of rng(14, 44, 1)) for (const r4 of rng(12, 30, 1))
  for (const outer of [false]) for (const branch of [1, -1]) {
    const e = evaluate({ xg, zg, Lp, r2, r3, r4, outer }, branch, 61);
    if (e.fail) { rej[e.fail] = (rej[e.fail] || 0) + 1; continue; }
    hits.push(e);
  }
  console.log('rejections:', JSON.stringify(rej), '\nfeasible:', hits.length);
  if (!hits.length) process.exit(1);
  const score = e => 0.15 * (e.p.zg + e.p.Lp) + 0.3 * e.p.xg + e.Tmax / 98.1 - 0.08 * e.muMin;
  hits.sort((a, b) => score(a) - score(b));
  console.log('  xg  zg  Lp r2 r3 r4 br |  beta  | thC -> thO |  gap  | mu | T kgf.cm');
  for (const e of hits.filter(e => !process.env.R2 || e.p.r2 == +process.env.R2).slice(0, 14)) {
    const q = e.p;
    console.log(`  ${q.xg} ${q.zg}  ${q.Lp} ${String(q.r2).padStart(2)} ${q.r3} ${q.r4} ${q.outer ? 'out' : 'in '} ${e.branch > 0 ? '+1' : '-1'} | ${q.beta.toFixed(1).padStart(6)} | ` +
      `${e.thC.toFixed(1)} -> ${e.thO.toFixed(1)} | ${e.gapOpen.toFixed(1)} | ${e.muMin.toFixed(0)} | ${(e.Tmax / 98.1).toFixed(1)}`);
  }
  W = hits[0];
} else {
  const { branch, ...p } = LOCKED;
  W = evaluate(p, branch);
  if (W.fail && IS_MAIN) { console.log('LOCKED design infeasible:', W.fail); process.exit(1); }
}
export const RESULT = W;
export const LOADS = { Ftip, Fgrip, DYN, PETG };

if (IS_MAIN) {
  const p = W.p, L = s => console.log(s);
  const ci = W.closedIdx, oi = W.tr.length - 1 - ci;
  L('\n================= REV D - SELECTED DESIGN =================');
  L(`ground pivots        = inner (+/-${p.xg}, ${p.zg}), outer (+/-${p.xg + FIX.pitch}, ${p.zg})`);
  L(`parallelogram links  = ${p.Lp} mm, pitch ${FIX.pitch} mm`);
  L(`bell-crank           = rocker r4 ${p.r4} mm at beta ${p.beta.toFixed(3)} deg from the link`);
  L(`coupler r3           = ${p.r3} mm, slider pin x +/-${FIX.xs}, crank r2 ${p.r2} mm, branch ${W.branch}`);
  L(`closed: phi ${W.tr[ci].phi}  s ${W.tr[ci].s.toFixed(1)}  theta ${W.thC.toFixed(3)}  B (${W.tr[ci].Bx.toFixed(2)}, ${W.tr[ci].Bz.toFixed(2)})`);
  L(`open  : phi ${W.tr[oi].phi}  s ${W.tr[oi].s.toFixed(1)}  theta ${W.thO.toFixed(3)}  B (${W.tr[oi].Bx.toFixed(2)}, ${W.tr[oi].Bz.toFixed(2)})`);
  L(`gap face to face     : ${FIX.faceGap} -> ${W.gapOpen.toFixed(1)} mm, jaws parallel throughout`);
  const zC = W.th.map(t => p.zg + p.Lp * Math.cos(t * R));
  L(`carrier pin z        : ${zC[ci].toFixed(1)} closed, ${zC[oi].toFixed(1)} open (jaw retracts ${(zC[ci] - zC[oi]).toFixed(1)} mm on opening)`);
  L(`min transmission ang : ${W.muMin.toFixed(1)} deg`);
  L(`servo torque, worst  : ${(W.Tmax / 98.1).toFixed(1)} kgf.cm -> DS3218MG 20 kgf.cm, SF ${(20 / (W.Tmax / 98.1)).toFixed(2)}`);
  L('\n  phi | slider z | theta | gap mm | mu');
  for (let i = 0; i < W.tr.length; i += 20)
    L(`  ${String(W.tr[i].phi).padStart(4)} | ${W.tr[i].s.toFixed(1).padStart(6)} | ${W.th[i].toFixed(1).padStart(6)} | ${W.gap[i].toFixed(1).padStart(5)} | ${W.tr[i].mu.toFixed(0)}`);

  // ====================================================== load path
  // Section sizes below are the ones cad/model.mjs builds. Change them there
  // AND here; the CAD prints the volumes this file turns into mass.
  const SEC = { linkW: 12, linkH: 16, rockW: 11, bladeW: 12, bladeH: 14, neckW: 9.6,
                cplW: 10, cplH: 5, plateT: 6, plateRun: 16, pinD: 5, tipFromPin: 56,
                blk1: 14, pad0: 32, plateSpan: 23, strutX: 27.5 };
  const sf = v => (PETG.Sy_print / v).toFixed(1);
  const Fd = Ftip * DYN;
  const iw = W.tr.reduce((a, t, k) => (t.mu < W.tr[a].mu ? k : a), 0);
  const Mjaw = Fgrip * p.Lp;                                 // worst case, cos(theta) = 1
  const Fc = Mjaw / (p.r4 * Math.sin(W.muMin * R)) * DYN;
  L('\n=== LOAD PATH (2 kg, mu 0.5 on the pads, x2 shock on structure) ===');
  L(`grip force per jaw   : ${Fgrip.toFixed(1)} N, jaw moment ${Mjaw.toFixed(0)} N.mm`);
  L(`coupler axial        : ${Fc.toFixed(0)} N at mu ${W.muMin.toFixed(0)} deg`);
  const sC = Fc / (SEC.cplW * SEC.cplH), Pcr = Math.PI ** 2 * PETG.E * (SEC.cplW * SEC.cplH ** 3 / 12) / p.r3 ** 2;
  const sR = Mjaw * DYN / (SEC.linkH * SEC.rockW ** 2 / 6);
  const armB = SEC.tipFromPin - SEC.blk1;
  const sBi = Fd * armB / (SEC.bladeH * SEC.bladeW ** 2 / 6), sBo = Fd * armB / (SEC.bladeW * SEC.bladeH ** 2 / 6);
  const sN = Fd * (SEC.tipFromPin - SEC.pad0) / (SEC.bladeH * SEC.neckW ** 2 / 6);
  const reach = p.Lp * Math.cos(W.thC * R) + SEC.tipFromPin;  // ground pivots -> fingertip
  const Mout = Fd * reach;
  const sL = Mout / (2 * SEC.linkW * SEC.linkH ** 2 / 6);
  const Fpin = Mout / SEC.plateSpan / 2;
  const sP = Fpin / (SEC.pinD * SEC.plateT);
  const sPl = Fpin * (p.xg + FIX.pitch - SEC.strutX) / (SEC.plateRun * SEC.plateT ** 2 / 6);
  const tipZ = p.zg + reach, Mfl = Fd * tipZ, Fbolt = Mfl / (80 / Math.SQRT2);   // 4 bolts at 45 deg on an 80 mm pitch circle
  const dB = Fd * armB ** 3 / (3 * PETG.E * (SEC.bladeH * SEC.bladeW ** 3 / 12));
  const rows = [
    ['bell-crank rocker root, in-plane', sR, PETG.Sy_print / sR],
    ['finger blade root, in-plane', sBi, PETG.Sy_print / sBi],
    ['finger blade root, out-of-plane', sBo, PETG.Sy_print / sBo],
    ['finger neck behind the pad recess', sN, PETG.Sy_print / sN],
    ['links, out-of-plane (2 share it)', sL, PETG.Sy_print / sL],
    ['clevis plate bearing at a pin', sP, PETG.Sy_print / sP],
    ['clevis plate, UNBRACED bound', sPl, PETG.Sy_print / sPl],
    ['coupler, direct', sC, PETG.Sy_print / sC],
  ];
  for (const [n, v, k] of rows) L(`  ${n.padEnd(36)} ${v.toFixed(2).padStart(6)} MPa   SF ${k.toFixed(1)}`);
  L(`  coupler buckling                      Pcr ${Pcr.toFixed(0)} N   SF ${(Pcr / Fc).toFixed(1)}`);
  L(`fingertip reach from ground pivots : ${reach.toFixed(1)} mm, out-of-plane moment ${(Mout / 1000).toFixed(2)} N.m`);
  L(`pin couple at the clevis           : ${Fpin.toFixed(0)} N per pin per plate`);
  L(`blade tip deflection, in-plane     : ${dB.toFixed(2)} mm (blade alone)`);
  L(`flange: ${(Mfl / 1000).toFixed(2)} N.m at ${tipZ.toFixed(1)} mm reach, worst M4 ${Fbolt.toFixed(0)} N = ${(Fbolt / 8.78).toFixed(1)} MPa, SF ${(640 / (Fbolt / 8.78)).toFixed(0)} on A2-70`);
  L('The clevis is a closed box (spine, posts, struts); the unbraced figure is a lower bound, FEM Study 3 gives the real one.');

  const CAD_VOL = 273.9, INFILL = 0.85, mP = CAD_VOL * 1.27 * INFILL;
  L(`\n=== MASS ===\nprinted ${CAD_VOL} cm3 -> ~${mP.toFixed(0)} g as printed; + servo 60 g, pins/bolts/pads ~45 g -> ~${(mP + 105).toFixed(0)} g`);
  const low = rows.filter(r => !r[0].includes('UNBRACED')).reduce((a, r) => Math.min(a, r[2]), 99);
  L(`\nlowest hand-calc SF on a printed part = ${low.toFixed(1)}; servo SF ${(20 / (W.Tmax / 98.1)).toFixed(2)}`);
}
