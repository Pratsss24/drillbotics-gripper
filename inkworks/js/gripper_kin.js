// Rev D kinematics, closed form. Same equations and LOCKED values as ../../calc/parallel_calc.js,
// repeated here because that file imports Node's url module. verify/check.mjs proves they agree.
// Units mm and degrees. Link angles run from +Z (towards the fingertips) to +X (outboard).
const R = Math.PI / 180;
export const K = { xg: 23, zg: 112, pitch: 20, Lp: 74, r2: 9, r3: 29, r4: 24, xs: 18, zServo: 72, xcClosed: 9, faceGap: 0.1 };
const FGRIP = 2 * 9.81 / (2 * 0.5);          // N per jaw: 2 kg, pad friction 0.5

function rocker(phi) {                        // slider pin S(xs, s) -> rocker pin B
  const s = K.zServo + K.r2 * Math.sin(phi * R);
  const dx = K.xs - K.xg, dz = s - K.zg, d = Math.hypot(dx, dz);
  const a = (d * d + K.r4 ** 2 - K.r3 ** 2) / (2 * d), h = Math.sqrt(K.r4 ** 2 - a * a);
  const ux = dx / d, uz = dz / d;
  const Bx = K.xg + a * ux - h * uz, Bz = K.zg + a * uz + h * ux;
  return { s, Bx, Bz, ang: Math.atan2(Bx - K.xg, Bz - K.zg) / R };
}
export const thClosed = Math.asin((K.xcClosed - K.xg) / K.Lp) / R;
const beta = rocker(90).ang - thClosed;       // fixed angle between rocker arm and long link

/** Everything about the linkage at servo angle phi (+90 closed, -90 open). Right side. */
export function solve(phi) {
  const { s, Bx, Bz, ang } = rocker(phi), th = ang - beta;
  return {
    phi, s, Bx, Bz, th,
    coupler: Math.atan2(Bx - K.xs, Bz - s) / R,
    cx: K.xg + K.Lp * Math.sin(th * R), cz: K.zg + K.Lp * Math.cos(th * R),   // inner carrier pin
    gap: 2 * K.Lp * (Math.sin(th * R) - Math.sin(thClosed * R)) + K.faceGap,
  };
}
/** Servo torque (kgf.cm) to press 19.6 N per jaw, by virtual work. Zero at both ends of travel. */
export function torque(phi) {
  const e = 0.05, dth = Math.abs(solve(phi + e).th - solve(phi - e).th) / (2 * e);
  return 2 * FGRIP * K.Lp * Math.cos(solve(phi).th * R) * dth / 98.1;
}
/** Servo angle at which the pads are `d` apart. */
export function phiForGap(d) {
  let lo = -90, hi = 90;                      // the gap falls all the way from lo to hi
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (solve(m).gap > d) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
