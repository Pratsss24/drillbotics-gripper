// 1) page kinematics against calc/parallel_calc.js over the full stroke
// 2) closed CAD meshes moved by the page's maths against the CAD's own open-pose meshes
import fs from 'fs';
import { RESULT } from '../../calc/parallel_calc.js';
import { K, solve, torque } from '../js/gripper_kin.js';
let e = { s: 0, Bx: 0, Bz: 0, th: 0, gap: 0 }, T = 0;
RESULT.tr.forEach((t, i) => {
  const m = solve(t.phi), ref = { s: t.s, Bx: t.Bx, Bz: t.Bz, th: RESULT.th[i], gap: RESULT.gap[i] };
  for (const k in e) e[k] = Math.max(e[k], Math.abs(m[k] - ref[k]));
  T = Math.max(T, torque(t.phi));
});
console.log('max error vs calc:', e, '| peak torque', T.toFixed(2), 'vs', (RESULT.Tmax / 98.1).toFixed(2));
const j = JSON.parse(fs.readFileSync(new URL('../../preview/gripper.json', import.meta.url))).poses;
const c = solve(90), o = solve(-90), D = Math.PI / 180;
const turn = (x0, z0, a, x1 = x0, z1 = z0) => ([x, y, z]) => { const dx = x - x0, dz = z - z0, C = Math.cos(a * D), S = Math.sin(a * D); return [x1 + C * dx + S * dz, y, z1 - S * dx + C * dz]; };
const right = {
  bell: turn(K.xg, K.zg, o.th - c.th), idler: turn(K.xg + K.pitch, K.zg, o.th - c.th),
  link: turn(K.xs, c.s, o.coupler - c.coupler, K.xs, o.s),
  finger: ([x, y, z]) => [x + o.cx - c.cx, y, z + o.cz - c.cz],
};
right.pad = right.finger;
const all = { body: (p) => p, servo: (p) => p, slider: ([x, y, z]) => [x, y, z + o.s - c.s], crank: turn(0, K.zServo, 180) };
for (const k in right) { all[k + 'R'] = right[k]; all[k + 'L'] = ([x, y, z]) => { const r = right[k]([-x, y, z]); return [-r[0], r[1], r[2]]; }; }
const box = (v, f = (p) => p) => { const b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let i = 0; i < v.length; i += 3) f([v[i], v[i + 1], v[i + 2]]).forEach((q, a) => { b[a] = Math.min(b[a], q); b[a + 3] = Math.max(b[a + 3], q); }); return b; };
let bad = 0;
for (const k in j.closed) {
  const A = box(j.closed[k].v, all[k]), B = box(j.open[k].v), d = Math.max(...A.map((q, i) => Math.abs(q - B[i])));
  if (d > 0.15) bad++;
  console.log(k.padEnd(8), 'extent error', d.toFixed(3), 'mm', d > 0.15 ? 'FAIL' : 'ok');
}
process.exit(bad || Math.max(...Object.values(e)) > 1e-6 ? 1 : 0);
