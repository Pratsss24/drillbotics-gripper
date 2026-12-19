// =====================================================================
//  Drillbotics gripper - Onshape FeatureScript export
// =====================================================================
//  Emits onshape/gripper.fs: one custom feature per part, each built as the
//  same sequence of sketch -> extrude -> boolean that cad/model.mjs performs.
//
//  WHAT THIS IS, AND IS NOT
//  It produces a native Onshape FEATURE TREE - real sketches you can open,
//  measure and edit - whose geometry is guaranteed to match the verified
//  replicad model, fillets included, because the curves are transcribed from
//  the profiles that model built rather than described a second time here.
//
//  It is NOT a parametric model. The sketch coordinates are resolved numbers,
//  not expressions. The parametric source of truth stays in calc/ and cad/:
//  change a parameter there, re-run, re-import. Treat the .fs like a build
//  artifact, not like something to edit in place.
//
//  Run:  node cad/onshape.mjs
// =====================================================================

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { measureVolume } from 'replicad';
import { builders, startRecording, PARAMS } from './model.mjs';

startRecording();

const OUT = fileURLToPath(new URL('../onshape/', import.meta.url));
fs.mkdirSync(OUT, { recursive: true });

const mm = n => `${(Math.round(n * 1e6) / 1e6)} * millimeter`;
const v2 = p => `vector(${Math.round(p[0] * 1e6) / 1e6}, ${Math.round(p[1] * 1e6) / 1e6}) * millimeter`;
const asXY = p => (Array.isArray(p) ? p : [p.x, p.y]);

// --------------------------------------------------------------- planes
// XY: profile axes are (global X, global Y), extruded along +Z.
// XZ: profile axes are (global X, global Z), extruded along +Y. The normal is
// -Y precisely so the plane's own y-axis (normal x xDirection) comes out as
// +Z; with a +Y normal the sketch would be mirrored in Z and every part would
// be built upside down in a way that still looks plausible.
// The origin must be dimensioned as a whole vector: FeatureScript will not
// accept vector(0, 0, 5 * millimeter), where one component carries a unit and
// the others do not. The normal and x-direction stay unitless.
const num = n => `${Math.round(n * 1e6) / 1e6}`;
const planeExpr = (frame, at) => frame === 'XY'
  ? `plane(vector(0, 0, ${num(at)}) * millimeter, vector(0, 0, 1), vector(1, 0, 0))`
  : frame === 'YZ'
  ? `plane(vector(${num(at)}, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0))`
  : `plane(vector(0, ${num(at)}, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0))`;
const dirExpr = frame => (frame === 'XY' ? 'vector(0, 0, 1)' : frame === 'YZ' ? 'vector(1, 0, 0)' : 'vector(0, 1, 0)');

// ------------------------------------------------------ curve transcription
// Only LINE and CIRCLE occur in these profiles, and replicad splits every full
// circle into arcs, so a three-point arc covers every curved case and no
// centre or radius ever has to be recovered from the kernel.
function curveLines(curve, sk, i) {
  const a = asXY(curve.firstPoint), b = asXY(curve.lastPoint);
  if (curve.geomType === 'LINE')
    return `    skLineSegment(${sk}, "c${i}", { "start" : ${v2(a)}, "end" : ${v2(b)} });`;
  if (curve.geomType !== 'CIRCLE')
    throw new Error(`unhandled curve type ${curve.geomType} - the emitter only knows LINE and CIRCLE`);
  const t = (curve.firstParameter + curve.lastParameter) / 2;
  const m = asXY(curve.value(t));
  return `    skArc(${sk}, "c${i}", { "start" : ${v2(a)}, "mid" : ${v2(m)}, "end" : ${v2(b)} });`;
}

function profileLines(prof, sk) {
  const bps = prof.innerShape.blueprints ?? [prof.innerShape];
  const out = [];
  let i = 0;
  for (const bp of bps) for (const c of bp.curves) out.push(curveLines(c, sk, i++));
  return out;
}

// ------------------------------------------------------------ feature body
function emitPart(name, ops) {
  const L = [];
  let n = 0;
  const mainQ = 'qCreatedBy(id + "ex0", EntityType.BODY)';

  for (const [k, o] of ops.entries()) {
    const ex = `id + "ex${n}"`;
    if (o.loft) {
      const [pa, pb] = o.loft;
      for (const [j, prof] of [pa, pb].entries()) {
        const sk = `sk${n}_${j}`;
        L.push(`    var ${sk} = newSketchOnPlane(context, id + "sk${n}_${j}", {`);
        L.push(`            "sketchPlane" : ${planeExpr(o.frame, j === 0 ? o.a : o.b)} });`);
        L.push(...profileLines(prof, sk));
        L.push(`    skSolve(${sk});`);
      }
      L.push(`    opLoft(context, ${ex}, { "profileSubqueries" : [`);
      L.push(`            qSketchRegion(id + "sk${n}_0"), qSketchRegion(id + "sk${n}_1") ] });`);
    } else {
      const sk = `sk${n}`;
      L.push(`    var ${sk} = newSketchOnPlane(context, id + "sk${n}", {`);
      L.push(`            "sketchPlane" : ${planeExpr(o.frame, o.a)} });`);
      L.push(...profileLines(o.prof, sk));
      L.push(`    skSolve(${sk});`);
      L.push(`    opExtrude(context, ${ex}, {`);
      L.push(`            "entities" : qSketchRegion(id + "sk${n}"),`);
      L.push(`            "direction" : ${dirExpr(o.frame)},`);
      L.push(`            "endBound" : BoundingType.BLIND,`);
      L.push(`            "endDepth" : ${mm(o.b - o.a)} });`);
    }

    if (k > 0) {
      const toolQ = `qCreatedBy(${ex}, EntityType.BODY)`;
      L.push(o.op === 'sub'
        ? `    opBoolean(context, id + "bo${n}", { "targets" : ${mainQ}, "tools" : ${toolQ},\n            "operationType" : BooleanOperationType.SUBTRACTION });`
        : `    opBoolean(context, id + "bo${n}", { "tools" : qUnion([${mainQ}, ${toolQ}]),\n            "operationType" : BooleanOperationType.UNION });`);
    }
    L.push('');
    n++;
  }
  return L;
}

// ------------------------------------------------- replay check (the real one)
// Rebuild each part from the recorded op list alone and compare the volume with
// the part model.mjs actually produced. If the list were short an op, out of
// order, or wrong about add-versus-subtract, the volumes would part company.
// Without this the .fs would be plausible-looking and unverifiable.
function replay(ops) {
  let solid = null;
  for (const o of ops) {
    let piece;
    if (o.loft) {
      const [lo, hi] = o.loft.map(p => p.clone());
      piece = o.frame === 'XY'
        ? lo.sketchOnPlane('XY', o.a)
            .loftWith(hi.sketchOnPlane('XY', o.b), { ruled: true })
        : hi.sketchOnPlane('XY', 0)
            .loftWith(lo.sketchOnPlane('XY', o.b - o.a), { ruled: true })
            .rotate(90, [0, 0, 0], [1, 0, 0]).translate([0, o.b, 0]);
    } else {
      const prof = o.prof.clone();
      piece = o.frame === 'XY'
        ? prof.sketchOnPlane('XY', o.a).extrude(o.b - o.a)
        : o.frame === 'YZ'
        ? prof.sketchOnPlane('YZ', o.a).extrude(o.b - o.a)
        : prof.sketchOnPlane('XY').extrude(o.b - o.a)
            .rotate(90, [0, 0, 0], [1, 0, 0]).translate([0, o.b, 0]);
    }
    solid = solid === null ? piece : (o.op === 'sub' ? solid.cut(piece) : solid.fuse(piece));
  }
  return solid;
}

// =====================================================================
//  build every part, check it, emit it
// =====================================================================
const header = `FeatureScript 2600;
import(path : "onshape/std/geometry.fs", version : "2600.0");

// =====================================================================
//  Drillbotics gripper - GENERATED FILE, do not edit by hand.
//  Produced by cad/onshape.mjs from the model in cad/model.mjs.
//  Regenerate with:  node cad/onshape.mjs
//
//  Closed pose. Sketch coordinates are resolved numbers: the parametric
//  model lives in the Node scripts, not here.
//
//  To use: create a Feature Studio, paste this in, commit, then in a Part
//  Studio add the features from the custom-features menu. Add them one at a
//  time - each part is independent, so a failure is local to one feature.
// =====================================================================
`;

const chunks = [header];
const report = [];

for (const [name, build] of Object.entries(builders)) {
  const solid = build();
  const ops = solid.__ops ?? [];
  const want = measureVolume(solid);

  let status;
  const rep = replay(ops);
  if (rep === null) status = 'not replayed';
  else {
    const got = measureVolume(rep);
    const err = Math.abs(got - want) / want;
    status = err < 1e-6 ? 'replay matches' : `REPLAY MISMATCH ${(err * 100).toFixed(3)}%`;
  }
  report.push({ name, ops: ops.length, cm3: want / 1000, status });

  chunks.push(`
annotation { "Feature Type Name" : "Gripper ${name}" }
export const gripper_${name} = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
${emitPart(name, ops).join('\n')}
    });
`);
}

const file = path.join(OUT, 'gripper.fs');
fs.writeFileSync(file, chunks.join(''));

console.log('--- part op lists ---');
for (const r of report)
  console.log(`  ${r.name.padEnd(7)} ${String(r.ops).padStart(3)} ops  ${r.cm3.toFixed(1).padStart(5)} cm3  ${r.status}`);
const bad = report.filter(r => r.status.startsWith('REPLAY MISMATCH'));
console.log(bad.length
  ? `\n  ${bad.length} part(s) do not replay - the emitted FeatureScript is NOT trustworthy`
  : '\n  every replayable part rebuilds from its op list alone');
console.log(`\nwrote ${file}`);
console.log(`${fs.readFileSync(file, 'utf8').split('\n').length} lines, ` +
  `${(fs.statSync(file).size / 1024).toFixed(0)} kB`);
