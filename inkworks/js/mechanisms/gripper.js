/* Drillbotics gripper, Rev D. The parts are the real CAD meshes (closed pose), moved by the
   closed-form linkage in ../gripper_kin.js. theta is one pick cycle; it sets the servo angle. */
import { HUES, D2R, mod, smooth } from '../kit.js';
import { K, solve, torque, phiForGap } from '../gripper_kin.js';

const MESH = await (await fetch(new URL('../../data/gripper_mesh.json', import.meta.url))).json();
const U = 1 / 30;                    // mm -> scene units

// ---------- one cycle: sweep shut, hold, sweep open, wait ----------
const SHUT = 120, HOLD = 210, OPEN = 330;
const SIZES = [40, 60, 20, 0];       // core diameters the button steps through; 0 = empty jaws
const dia = (s) => s.mech.d ?? SIZES[0];
const contact = {};
const stopPhi = (s) => { const d = dia(s); return d ? (contact[d] ??= phiForGap(d)) : 90; };
function servo(phi, s) {             // servo angle; the core stops it early
  const t = mod(phi, 360), want = t < SHUT ? -90 + 180 * t / SHUT : t < HOLD ? 90 : t < OPEN ? 90 - 180 * (t - HOLD) / (OPEN - HOLD) : -90;
  return Math.min(want, stopPhi(s));
}
const bounds = (s) => {              // gripping starts where the pads meet the core, not at a fixed angle
  const f = (stopPhi(s) + 90) / 180;
  return [0, SHUT * f, OPEN - (OPEN - HOLD) * f, OPEN];
};
const lift = (phi, s) => (dia(s) ? 22 * smooth(128, 152, mod(phi, 360)) * (1 - smooth(178, 202, mod(phi, 360))) : 0);

export default {
  id: 'gripper',
  meta: {
    pageTitle: 'How the Drillbotics Gripper Works',
    fig: 'Fig. 01', caption: 'Parallel-finger gripper · Rev D · TU Clausthal Drillbotics',
    title: 'How one <em>servo</em> closes two parallel fingers',
    lede: 'A half turn of one small motor becomes a straight, level squeeze.',
    titleBlock: { title: 'Drillbotics gripper', dwg: 'DBG-REV-D' },
    alt: 'Interactive 3D drawing of the Drillbotics parallel-finger gripper', layout: 'sheet',
  },
  cycle: 360, start: 8,
  phases: [
    { name: 'Close', nick: 'reach', list: 'Close', short: 'CLOSE', key: 'Closing', color: HUES.blue,
      text: 'The servo turns its crank, and the crank pin pushes the slider towards the fingers. Two short couplers pull the bell-cranks round, and both fingers swing inwards without tilting.' },
    { name: 'Grip', nick: 'hold', list: 'Grip', short: 'GRIP', key: 'Gripping', color: HUES.red,
      text: 'The soft pads meet the rock core and the servo can turn no further. It keeps pushing, so friction carries the core. The gripper stays still in this view, so the bench drops away as the arm lifts. With no core, the pads just meet each other.' },
    { name: 'Release', nick: 'let go', list: 'Release', short: 'RELEASE', key: 'Opening', color: HUES.ochre,
      text: 'With the core back on the bench the servo turns the other way. The slider pulls back and the same links carry both fingers outwards.' },
    { name: 'Ready', nick: 'wait', list: 'Ready', short: 'READY', key: 'Open', color: HUES.grey,
      text: 'The jaws are fully open at 86.5 mm. The crank is in line with the slider here, so the fingers barely move as the servo starts to turn.' },
  ],
  bounds,
  instances: { count: 1, label: 'Gripper', short: 'Cycle', offset: [0] },
  driver: {
    inputLabel: 'Servo speed', inputHint: 'How fast the crank turns while it is free to move.',
    input: 0.3,
    target: (x) => 60 + 300 * x,
    inputFormat: (x) => `${Math.round(60 + 300 * x)}°/s`,
    inertia: 3,
    degPerSec: (rate) => rate * SHUT / 180,
  },
  speeds: [10, 4, 1], speed: 4,
  gauge: { max: 90, minor: 5, major: 15, label: 'PAD GAP', unit: 'mm', value: (s) => solve(servo(s.phi[0], s)).gap, readout: (v) => v.toFixed(1) },
  plot: { label: 'Servo torque to grip 2 kg', x: (p, s) => (servo(p, s) + 90) / 180, y: (p, s) => torque(servo(p, s)), yUnit: 'kgf·cm', xTicks: ['-90°', 'servo', '+90°'], yMin: 9.5 },
  chart: { label: 'Pick cycle', note: 'Drag to scrub through one pick.', markers: [] },
  layers: [{ key: 'body', label: 'Body', on: true }, { key: 'servo', label: 'Servo', on: true }, { key: 'core', label: 'Core', on: true }],
  actions: [{ label: 'Change core', run(s) {
    s.mech.d = SIZES[(SIZES.indexOf(dia(s)) + 1) % SIZES.length];
    s.tween = null; s.theta -= mod(s.theta, 360);      // swap cores with the jaws open
  } }],
  view: { target: [0, -152 * U, 0], dir: [1.9, 1.0, 6], radius: 5.7, radiusFigure: 5.9, radiusCompact: 6.1, minDist: 8, maxDist: 60,
    box: [[-80 * U, -306 * U, -48 * U], [80 * U, 0, 48 * U]] },
  compactCallouts: [2, 3, 5, 8],

  build(kit, { state }) {
    const { THREE, part, ghost, M, scene } = kit;
    const root = new THREE.Group();
    root.rotation.x = Math.PI / 2;          // CAD +Z (forward) points down, the open face looks at us
    scene.add(root);

    // geometry of one CAD part, in scene units, relative to the pivot (px, pz)
    const geo = (name, px = 0, pz = 0) => {
      const m = MESH[name], g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(m.v, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(m.n, 3));
      g.setIndex(m.t);
      return g.translate(-px, 0, -pz).scale(U, U, U);
    };
    const put = (o, x, z) => { o.position.x = x * U; o.position.z = z * U; };
    const add = (o, x = 0, z = 0, to = root) => { put(o, x, z); to.add(o); return o; };
    const yCyl = (r, y0, y1) => new THREE.CylinderGeometry(r * U, r * U, (y1 - y0) * U, 24).translate(0, (y0 + y1) / 2 * U, 0);

    const c = solve(90);
    const body = add(ghost(geo('body')));
    const servoCase = add(part(geo('servo'), M.dark));
    const slider = add(part(geo('slider', 0, c.s), M.alloy));
    const crank = add(part(geo('crank', 0, K.zServo), M.copper), 0, K.zServo);

    const padMat = M.rubber.clone(), padCold = M.rubber.color.clone(), padHot = new THREE.Color(HUES.red);
    const sides = [['R', 1], ['L', -1]].map(([n, k]) => {
      const bell = add(part(geo('bell' + n, k * K.xg, K.zg), M.steel), k * K.xg, K.zg);
      const idler = add(part(geo('idler' + n, k * (K.xg + K.pitch), K.zg), M.valve), k * (K.xg + K.pitch), K.zg);
      const link = add(part(geo('link' + n, k * K.xs, c.s), M.copper));
      const finger = add(part(geo('finger' + n, k * c.cx, c.cz), M.alloy));
      finger.add(part(geo('pad' + n, k * c.cx, c.cz), padMat));
      for (const x of [K.xg, K.xg + K.pitch]) add(part(yCyl(2.5, -18, 12.6), M.dark), k * x, K.zg);
      for (const x of [0, K.pitch]) add(part(yCyl(2.5, -18, 12.6), M.dark), k * x, 0, finger);
      const pinB = add(part(yCyl(2.5, -11, 11), M.dark));
      const pinS = add(part(yCyl(2.5, 4.5, 20.5), M.dark));
      return { k, bell, idler, link, finger, pinB, pinS };
    });

    // rock core standing on a bench, gripped by its upper end
    const sample = new THREE.Group(), bench = new THREE.Group();
    root.add(sample, bench);
    const CORE = 72, cores = {};
    for (const d of SIZES) if (d) {
      cores[d] = part(new THREE.CylinderGeometry(d / 2 * U, d / 2 * U, CORE * U, 48).rotateX(Math.PI / 2), M.ceramic);
      cores[d].position.y = -2.5 * U;       // the pads are centred at y -2.5
      sample.add(cores[d]);
    }
    bench.add(ghost(new THREE.BoxGeometry(150 * U, 80 * U, 5 * U)));

    let showCore = true;
    function pose(theta, dt, s) {
      const phi = s.phi[0], a = servo(phi, s), m = solve(a), d = dia(s);
      put(slider, 0, m.s);
      crank.rotation.y = (90 - a) * D2R;
      for (const p of sides) {
        const turn = p.k * (m.th - c.th) * D2R;
        p.bell.rotation.y = p.idler.rotation.y = turn;
        put(p.link, p.k * K.xs, m.s); p.link.rotation.y = p.k * (m.coupler - c.coupler) * D2R;
        put(p.finger, p.k * m.cx, m.cz);
        put(p.pinB, p.k * m.Bx, m.Bz);
        put(p.pinS, p.k * K.xs, m.s);
      }
      const b = bounds(s), gripping = phi >= b[1] && phi < b[2];
      padMat.color.copy(padCold).lerp(padHot, gripping ? 0.75 : 0);
      const top = solve(stopPhi(s)).cz + 26;                 // core position is set by where it gets gripped
      sample.visible = bench.visible = showCore && d > 0;
      sample.position.z = (top + CORE / 2) * U;
      bench.position.z = (top + CORE + 2.5 + lift(phi, s)) * U;
      for (const n of Object.keys(cores)) cores[n].visible = +n === d;
    }

    const on = (g, x, y, z) => (v) => g.localToWorld(v.set(x * U, y * U, z * U));
    const [Rt, Lt] = sides;
    return {
      root, pose,
      setLayer(key, v) {
        if (key === 'body') body.visible = v;
        if (key === 'servo') servoCase.visible = v;
        if (key === 'core') showCore = v;
      },
      callouts: [
        { n: 1, name: 'Mounting plate', at: on(root, -46, 0, 4) },
        { n: 2, name: 'Servo', at: on(root, -8, 15.5, 56) },
        { n: 3, name: 'Slider', at: on(slider, 15, 26, 0) },
        { n: 4, name: 'Coupler', at: (v) => { const m = solve(servo(state.phi[0], state)); return root.localToWorld(v.set((K.xs + m.Bx) / 2 * U, 10.5 * U, (m.s + m.Bz) / 2 * U)); } },
        { n: 5, name: 'Bell-crank', at: on(Rt.bell, -8, 5.5, 36) },
        { n: 6, name: 'Idler link', at: on(Rt.idler, 0, 5.5, 38) },
        { n: 7, name: 'Fixed pivot', at: on(root, -(K.xg + K.pitch), 12.6, K.zg) },
        { n: 8, name: 'Finger', at: on(Lt.finger, -8, 4.5, 24) },
        { n: 9, name: 'Soft pad (TPU)', at: on(Rt.finger, -7.5, 4.5, 48) },
        { n: 10, name: 'Crank', at: on(crank, 0, 26, 9) },
      ],
      readouts: [
        { label: 'Servo angle', value: ({ phi, s }) => `${Math.round(servo(phi, s)) + 0}°` },
        { label: 'Slider travel', value: ({ phi, s }) => `${(solve(servo(phi, s)).s - 63).toFixed(1)} of 18 mm` },
        { label: 'Link angle', value: ({ phi, s }) => `${solve(servo(phi, s)).th.toFixed(1)}°` },
        { label: 'Core', value: ({ s }) => (dia(s) ? `Ø${dia(s)} mm` : 'none') },
        { label: 'Pads', value: ({ phase, s }) => (phase === 1 ? { text: dia(s) ? 'gripping' : 'touching', cls: 'hot' } : 'free') },
      ],
    };
  },
};
