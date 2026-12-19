// =====================================================================
//  Drillbotics gripper - native Onshape feature list
// =====================================================================
//  Writes onshape/native_build.json: every part as the ordinary Sketch and
//  Extrude features a person would make by hand, grouped into one Part Studio
//  per kind of part. Unlike gripper.fs this is not a custom feature - once it
//  is in Onshape each sketch opens and edits like any other.
//
//  The geometry is transcribed from the profiles cad/model.mjs really built,
//  and each part carries the volume and bounding box of the real solid, so
//  whatever builds it in Onshape can check the result against the source.
//
//  Run:  node cad/onshape_native.mjs
// =====================================================================
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { measureVolume } from 'replicad';
import { builders, hardware, startRecording } from './model.mjs';

startRecording();
const OUT = fileURLToPath(new URL('../onshape/', import.meta.url));
const r6 = n => Math.round(n * 1e6) / 1e6;
const xy = p => (Array.isArray(p) ? p : [p.x, p.y]);

// circle through three points
function circle3(a, m, b) {
  const d = 2 * (a[0] * (m[1] - b[1]) + m[0] * (b[1] - a[1]) + b[0] * (a[1] - m[1]));
  const s = p => p[0] * p[0] + p[1] * p[1];
  const cx = (s(a) * (m[1] - b[1]) + s(m) * (b[1] - a[1]) + s(b) * (a[1] - m[1])) / d;
  const cy = (s(a) * (b[0] - m[0]) + s(m) * (a[0] - b[0]) + s(b) * (m[0] - a[0])) / d;
  return { c: [cx, cy], r: Math.hypot(a[0] - cx, a[1] - cy) };
}

function entitiesOf(prof) {
  const bps = prof.innerShape.blueprints ?? [prof.innerShape];
  const out = [];
  for (const bp of bps) {
    const arcs = [];
    let allArc = true;
    for (const c of bp.curves) {
      const a = xy(c.firstPoint), b = xy(c.lastPoint);
      if (c.geomType === 'LINE') { allArc = false; arcs.push({ t: 'l', p: [...a, ...b].map(r6) }); continue; }
      if (c.geomType !== 'CIRCLE') throw new Error(`unhandled curve ${c.geomType}`);
      const m = xy(c.value((c.firstParameter + c.lastParameter) / 2));
      const { c: ctr, r } = circle3(a, m, b);
      const ccw = (m[0] - a[0]) * (b[1] - m[1]) - (m[1] - a[1]) * (b[0] - m[0]) > 0;
      const [p0, p1] = ccw ? [a, b] : [b, a];
      const s = Math.atan2(p0[1] - ctr[1], p0[0] - ctr[0]);
      let e = Math.atan2(p1[1] - ctr[1], p1[0] - ctr[0]);
      while (e <= s + 1e-12) e += 2 * Math.PI;
      arcs.push({ t: 'a', c: ctr.map(r6), r: r6(r), s, e });
    }
    // replicad splits a full circle into arcs; a person draws one circle
    const first = arcs[0];
    const same = allArc && arcs.every(k => Math.hypot(k.c[0] - first.c[0], k.c[1] - first.c[1]) < 1e-5 && Math.abs(k.r - first.r) < 1e-5);
    const sweep = arcs.reduce((t, k) => t + (k.t === 'a' ? k.e - k.s : 0), 0);
    if (same && Math.abs(sweep - 2 * Math.PI) < 1e-6) out.push({ t: 'c', c: first.c, r: first.r });
    else out.push(...arcs);
  }
  return out;
}

const PLANE = { XZ: 'Front', XY: 'Top', YZ: 'Right' };
const extent = prof => { const b = prof.boundingBox.bounds; return b[1][0] - b[0][0]; };

function stepsOf(ops) {
  const steps = [];
  ops.forEach((o, k) => {
    const op = k === 0 ? 'NEW' : o.op === 'sub' ? 'REMOVE' : 'ADD';
    if (o.loft) {
      // A ruled loft between a profile and its own offset is a drafted extrude:
      // sketch the larger one, extrude toward the smaller, draft inward.
      const [pa, pb] = o.loft, wa = extent(pa), wb = extent(pb);
      const [big, from, to] = wa > wb ? [pa, o.a, o.b] : [pb, o.b, o.a];
      const deg = Math.atan(Math.abs(wa - wb) / 2 / Math.abs(o.b - o.a)) * 180 / Math.PI;
      steps.push({ plane: PLANE[o.frame], ents: entitiesOf(big), op, a: r6(from), b: r6(to), draft: r6(deg) });
    } else {
      steps.push({ plane: PLANE[o.frame], ents: entitiesOf(o.prof), op, a: r6(o.a), b: r6(o.b) });
    }
  });
  return steps;
}

// One Part Studio per kind of part, named the way the BOM names them.
const STUDIOS = [
  ['Body', [['body', 'Body']]],
  ['Servo DS3218MG', [['servo', 'Servo DS3218MG']]],
  ['Servo crank', [['crank', 'Servo crank']]],
  ['Yoke slider', [['slider', 'Yoke slider']]],
  ['Bell cranks', [['bellR', 'Bell crank R'], ['bellL', 'Bell crank L']]],
  ['Idler links', [['idlerR', 'Idler link R'], ['idlerL', 'Idler link L']]],
  ['Coupler links', [['linkR', 'Coupler link R'], ['linkL', 'Coupler link L']]],
  ['Fingers', [['fingerR', 'Finger R'], ['fingerL', 'Finger L']]],
  ['Finger pads', [['padR', 'Finger pad R (TPU)'], ['padL', 'Finger pad L (TPU)']]],
];

const describe = (name, solid) => {
  const b = solid.boundingBox.bounds;
  return { name, vol: r6(measureVolume(solid)), bb: [...b[0], ...b[1]].map(r6) };
};

const data = { studios: [] };
for (const [studio, list] of STUDIOS) {
  const parts = [], steps = [];
  for (const [key, name] of list) {
    const solid = builders[key]();
    parts.push(describe(name, solid));
    steps.push(...stepsOf(solid.__ops ?? []));
  }
  data.studios.push({ name: studio, parts, steps });
}

// pins: one circle and one extrude each
{
  const parts = [], steps = [];
  const label = { G1: 'Ground pivot pin inner', G2: 'Ground pivot pin outer', C1: 'Finger pin inner',
                  C2: 'Finger pin outer', B: 'Rocker pin', S: 'Slider pin' };
  for (const [key, solid] of Object.entries(hardware())) {
    const m = key.match(/^pin([A-Z]\d?)([LR])$/);
    parts.push(describe(`${label[m[1]]} ${m[2]}`, solid));
    steps.push(...stepsOf(solid.__ops ?? []));
  }
  data.studios.push({ name: 'Pins', parts, steps });
}

fs.mkdirSync(OUT, { recursive: true });
const file = path.join(OUT, 'native_build.json');
fs.writeFileSync(file, JSON.stringify(data));
for (const s of data.studios)
  console.log(`${s.name.padEnd(16)} ${String(s.parts.length).padStart(2)} part(s)  ${String(s.steps.length).padStart(3)} sketch+extrude pairs  ` +
    `${s.steps.filter(t => t.draft).length ? s.steps.filter(t => t.draft).length + ' drafted' : ''}`);
console.log(`\nwrote ${file}  ${(fs.statSync(file).size / 1024).toFixed(0)} kB, ` +
  `${data.studios.reduce((a, s) => a + s.steps.length, 0)} feature pairs`);
