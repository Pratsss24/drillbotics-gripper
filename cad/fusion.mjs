// =====================================================================
//  Drillbotics gripper - Autodesk Fusion export
// =====================================================================
//  Emits fusion/GripperBuild.py: a Fusion script that rebuilds the gripper as
//  eight real components, each with a live feature tree of sketch -> extrude ->
//  join/cut, plus revolute and slider joints so the mechanism actually moves.
//
//  WHAT THIS IS, AND IS NOT
//  The geometry is guaranteed to match the verified replicad model because the
//  sketch curves are transcribed from the profiles that model built, not
//  described a second time here. You get a native Fusion feature tree you can
//  open, measure, edit and export.
//
//  It is NOT a parametric model. Sketch coordinates are resolved numbers with
//  no dimensional constraints behind them, so dragging a sketch point moves it
//  but nothing follows. Emitting named user parameters would be worse than
//  useless - they would look like they drive the model while the geometry
//  ignored them. The parametric source of truth stays in cad/model.mjs:
//  change it there, re-run this, re-import.
//
//  Run:  node cad/fusion.mjs
// =====================================================================

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { measureVolume } from 'replicad';
import { builders, startRecording, PARAMS } from './model.mjs';

startRecording();

const OUT = fileURLToPath(new URL('../fusion/', import.meta.url));
fs.mkdirSync(OUT, { recursive: true });

const { MECH, PIN } = PARAMS;
const r6 = n => Math.round(n * 1e6) / 1e6;
const asXY = p => (Array.isArray(p) ? p : [p.x, p.y]);

// ------------------------------------------------------- loop transcription
// Each loop is emitted as a head-to-tail chain in which every shared endpoint
// is literally the same number, so Fusion merges the sketch points and closes
// the profile. Two endpoints that differ in the last bit leave a hairline gap,
// no profile forms, and the extrude fails with nothing obviously wrong in the
// sketch - so the chain is asserted rather than assumed.
function loopCurves(bp, where) {
  const out = [];
  let cur = null, first = null;
  for (const c of bp.curves) {
    const a = asXY(c.firstPoint).map(r6);
    const b = asXY(c.lastPoint).map(r6);
    if (cur === null) { cur = a; first = a; }
    else if (Math.hypot(cur[0] - a[0], cur[1] - a[1]) > 1e-5)
      throw new Error(`${where}: curves are not head-to-tail ` +
        `(expected ${cur}, got ${a}) - the loop would not close in Fusion`);
    if (c.geomType === 'LINE') out.push(['L', cur[0], cur[1], b[0], b[1]]);
    else if (c.geomType === 'CIRCLE') {
      const t = (c.firstParameter + c.lastParameter) / 2;
      const m = asXY(c.value(t)).map(r6);
      out.push(['A', cur[0], cur[1], m[0], m[1], b[0], b[1]]);
    } else throw new Error(`${where}: unhandled curve type ${c.geomType}`);
    cur = b;
  }
  if (Math.hypot(cur[0] - first[0], cur[1] - first[1]) > 1e-5)
    throw new Error(`${where}: loop does not close (${cur} vs ${first})`);
  // Snap the final endpoint onto the first so the chain closes exactly.
  const last = out[out.length - 1];
  last[last.length - 2] = first[0];
  last[last.length - 1] = first[1];
  return out;
}

// Polygonise a loop so its area and containment can be computed from the data
// actually being written out, rather than from the kernel's own objects. This
// is what makes the area check below a check on the emitted file.
function polyOf(curves, perArc = 512) {
  const pts = [];
  for (const c of curves) {
    if (c[0] === 'L') pts.push([c[1], c[2]]);
    else {
      // Circular arc through three points: recover centre, sweep it.
      const [, x1, y1, xm, ym, x2, y2] = c;
      const d = 2 * (x1 * (ym - y2) + xm * (y2 - y1) + x2 * (y1 - ym));
      if (Math.abs(d) < 1e-9) { pts.push([x1, y1]); continue; }
      const s1 = x1 * x1 + y1 * y1, sm = xm * xm + ym * ym, s2 = x2 * x2 + y2 * y2;
      const cx = (s1 * (ym - y2) + sm * (y2 - y1) + s2 * (y1 - ym)) / d;
      const cy = (s1 * (x2 - xm) + sm * (x1 - x2) + s2 * (xm - x1)) / d;
      const ang = (x, y) => Math.atan2(y - cy, x - cx);
      const r = Math.hypot(x1 - cx, y1 - cy);
      let a1 = ang(x1, y1), am = ang(xm, ym), a2 = ang(x2, y2);
      const norm = t => ((t % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      let sweep = norm(a2 - a1), mid = norm(am - a1);
      if (mid > sweep) sweep -= 2 * Math.PI;          // arc runs the other way
      for (let i = 0; i < perArc; i++)
        pts.push([cx + r * Math.cos(a1 + sweep * i / perArc),
                  cy + r * Math.sin(a1 + sweep * i / perArc)]);
    }
  }
  return pts;
}
const areaOf = pts => {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a) / 2;
};
const pointInPoly = ([px, py], pts) => {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > py) !== (yj > py) &&
        px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

// ------------------------------------------------------------ decomposition
// A sketch holding an outer loop and a hole gives Fusion two candidate
// profiles, and picking the wrong one silently fills the hole. Rather than
// guess at profile ordering, every profile is split so each sketch carries
// exactly ONE loop: outer loops are added, inner loops are cut over the same
// span. One profile in a sketch is one profile, with nothing to choose.
let AREA_CHECKS = [];
function decompose(prof, where) {
  const bps = prof.innerShape.blueprints ?? [prof.innerShape];
  const loops = bps.map(bp => {
    const curves = loopCurves(bp, where);
    const poly = polyOf(curves);
    return { curves, poly, area: areaOf(poly) };
  });
  for (const L of loops) {
    L.depth = loops.filter(o => o !== L && pointInPoly(L.poly[0], o.poly)).length;
    if (L.depth > 1)
      throw new Error(`${where}: loop nested ${L.depth} deep - the emitter ` +
        `only handles outer loops and the holes directly inside them`);
  }
  // Net area of what is being emitted, against what replicad actually had.
  const net = loops.reduce((a, L) => a + (L.depth ? -L.area : L.area), 0);
  const want = measureVolume(prof.clone().sketchOnPlane('XY').extrude(1));
  AREA_CHECKS.push({ where, net, want, err: Math.abs(net - want) / Math.max(want, 1e-9) });
  return loops;
}

// --------------------------------------------------------------- emit data
const py = v => {
  if (Array.isArray(v)) return `[${v.map(py).join(',')}]`;
  if (typeof v === 'string') return JSON.stringify(v);
  return `${r6(v)}`;
};

const report = [];
const partsPy = [];

for (const [name, build] of Object.entries(builders)) {
  const solid = build();
  const ops = solid.__ops ?? [];
  const cm3 = measureVolume(solid) / 1000;
  const emitted = [];

  for (const [k, o] of ops.entries()) {
    const kind = k === 0 ? 'add' : (o.op === 'sub' ? 'sub' : 'add');
    if (o.loft) {
      const [lo, hi] = o.loft;
      const a = decompose(lo, `${name} op${k} loft-low`);
      const b = decompose(hi, `${name} op${k} loft-high`);
      if (a.length !== 1 || b.length !== 1)
        throw new Error(`${name} op${k}: lofted sections must be single loops`);
      emitted.push({ t: 'loft', op: kind, frame: o.frame, a: o.a, b: o.b,
                     lo: a[0].curves, hi: b[0].curves });
    } else {
      for (const L of decompose(o.prof, `${name} op${k}`)) {
        // A hole inside an added lump is a cut; a hole inside a cutting lump
        // is material being put back, so the sense flips with the loop depth.
        const sense = L.depth ? (kind === 'add' ? 'sub' : 'add') : kind;
        emitted.push({ t: 'ext', op: sense, frame: o.frame, a: o.a, b: o.b, loop: L.curves });
      }
    }
  }

  report.push({ name, ops: ops.length, emitted: emitted.length, cm3 });
  const rows = emitted.map(e => e.t === 'loft'
    ? `  {"t":"loft","op":"${e.op}","frame":"${e.frame}","a":${r6(e.a)},"b":${r6(e.b)},` +
      `"lo":${py(e.lo)},"hi":${py(e.hi)}},`
    : `  {"t":"ext","op":"${e.op}","frame":"${e.frame}","a":${r6(e.a)},"b":${r6(e.b)},` +
      `"loop":${py(e.loop)}},`);
  partsPy.push(`PARTS["${name}"] = [\n${rows.join('\n')}\n]\n`);
}

// ------------------------------------------------------------------- joints
// Pivot axes all run along global Y, so every revolute joint is built the same
// way. The slider runs along Z. Named here rather than in the Python so the
// coordinates come from the same constants as the geometry.
const JOINTS = [
  ['leverL', 'revolute', [-MECH.xPiv, 0, MECH.zPiv], 'jaw pivot, left'],
  ['leverR', 'revolute', [MECH.xPiv, 0, MECH.zPiv], 'jaw pivot, right'],
  ['slider', 'slider', [0, 0, MECH.closed.s], 'scotch-yoke slider'],
  ['crank', 'revolute', [0, 0, MECH.zServo], 'servo crank'],
];

const header = `# =====================================================================
#  Drillbotics gripper - GENERATED FILE, do not edit by hand.
#  Produced by cad/fusion.mjs from the model in cad/model.mjs.
#  Regenerate with:  node cad/fusion.mjs
#
#  Closed pose. Eight components, each with a real feature tree. Sketch
#  coordinates are resolved numbers: the parametric model lives in the Node
#  scripts, not here.
#
#  To run: Fusion -> Utilities -> Add-Ins -> Scripts, add this folder, Run.
# =====================================================================

import adsk.core, adsk.fusion, traceback, math

MM = 0.1          # Fusion works internally in centimetres
TOL = 1e-6

PARTS = {}

${partsPy.join('\n')}
JOINTS = ${JSON.stringify(JOINTS).replace(/"/g, "'")}

EXPECTED_CM3 = ${JSON.stringify(Object.fromEntries(report.map(r => [r.name, r6(r.cm3)])))}


def add_loop(sk, loop):
    """Draw one closed loop. Shared endpoints are identical numbers, so Fusion
    merges the sketch points and a single profile forms."""
    P = adsk.core.Point3D.create
    lines = sk.sketchCurves.sketchLines
    arcs = sk.sketchCurves.sketchArcs
    for c in loop:
        if c[0] == 'L':
            lines.addByTwoPoints(P(c[1] * MM, c[2] * MM, 0), P(c[3] * MM, c[4] * MM, 0))
        else:
            arcs.addByThreePoints(P(c[1] * MM, c[2] * MM, 0),
                                  P(c[3] * MM, c[4] * MM, 0),
                                  P(c[5] * MM, c[6] * MM, 0))


def place(comp, body, frame, a, b):
    """Move a body built on the XY plane into its place in the model.

    Every sketch is made on the XY plane and extruded along +Z, then moved, so
    that nothing depends on how Fusion happens to orient its own XZ plane -
    an assumption that mirrors a model while still looking plausible. For an
    XZ-frame feature the profile axes are (X, Z) and the extrusion runs along
    +Y, which is a +90 deg turn about X followed by a shift to y = b.
    Rotation and translation are applied as two separate moves so the order is
    not left to matrix-multiplication conventions."""
    def move(matrix):
        bodies = adsk.core.ObjectCollection.create()
        bodies.add(body)
        moves = comp.features.moveFeatures
        try:
            mi = moves.createInput2(bodies)
            mi.defineAsFreeMove(matrix)
        except (AttributeError, RuntimeError):
            mi = moves.createInput(bodies, matrix)   # older API
        moves.add(mi)

    if frame == 'XY':
        m = adsk.core.Matrix3D.create()
        m.translation = adsk.core.Vector3D.create(0, 0, a * MM)
        move(m)
    else:
        r = adsk.core.Matrix3D.create()
        r.setToRotation(math.pi / 2,
                        adsk.core.Vector3D.create(1, 0, 0),
                        adsk.core.Point3D.create(0, 0, 0))
        move(r)
        t = adsk.core.Matrix3D.create()
        t.translation = adsk.core.Vector3D.create(0, b * MM, 0)
        move(t)


def build_part(comp, name, ops, log):
    main = None
    for i, o in enumerate(ops):
        depth = (o['b'] - o['a']) * MM
        if o['t'] == 'loft':
            sk0 = comp.sketches.add(comp.xYConstructionPlane)
            add_loop(sk0, o['lo'])
            planes = comp.constructionPlanes
            pi = planes.createInput()
            pi.setByOffset(comp.xYConstructionPlane,
                           adsk.core.ValueInput.createByReal(depth))
            pl = planes.add(pi)
            sk1 = comp.sketches.add(pl)
            add_loop(sk1, o['hi'])
            if sk0.profiles.count != 1 or sk1.profiles.count != 1:
                raise RuntimeError('%s op %d: loft sections did not form single '
                                   'profiles (%d / %d)'
                                   % (name, i, sk0.profiles.count, sk1.profiles.count))
            li = comp.features.loftFeatures.createInput(
                adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
            li.loftSections.add(sk0.profiles.item(0))
            li.loftSections.add(sk1.profiles.item(0))
            li.isSolid = True
            feat = comp.features.loftFeatures.add(li)
        else:
            sk = comp.sketches.add(comp.xYConstructionPlane)
            add_loop(sk, o['loop'])
            if sk.profiles.count != 1:
                raise RuntimeError('%s op %d: expected one profile, got %d - the '
                                   'loop did not close' % (name, i, sk.profiles.count))
            ei = comp.features.extrudeFeatures.createInput(
                sk.profiles.item(0),
                adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
            ei.setDistanceExtent(False, adsk.core.ValueInput.createByReal(depth))
            feat = comp.features.extrudeFeatures.add(ei)

        body = feat.bodies.item(0)
        place(comp, body, o['frame'], o['a'], o['b'])

        if main is None:
            main = body
            main.name = name
            continue

        tools = adsk.core.ObjectCollection.create()
        tools.add(body)
        ci = comp.features.combineFeatures.createInput(main, tools)
        ci.operation = (adsk.fusion.FeatureOperations.CutFeatureOperation
                        if o['op'] == 'sub'
                        else adsk.fusion.FeatureOperations.JoinFeatureOperation)
        ci.isKeepToolBodies = False
        comp.features.combineFeatures.add(ci)

    return main


def add_joints(root, comps, log):
    """Revolute and slider joints, so the linkage can be dragged in Fusion.
    Each one is attempted on its own: a joint that will not take is reported
    and skipped rather than losing the geometry that already built."""
    body_comp = comps.get('body')
    if body_comp is None:
        log.append('joints skipped: no body component')
        return
    for name, kind, pt, label in JOINTS:
        comp = comps.get(name)
        if comp is None:
            continue
        try:
            p = adsk.core.Point3D.create(pt[0] * MM, pt[1] * MM, pt[2] * MM)
            # One construction point inside each component. Both components sit
            # at the identity transform, so the two points coincide in space and
            # the joint closes on itself without having to be dragged together.
            g1 = adsk.fusion.JointGeometry.createByPoint(
                comp.constructionPoints.add(_point_input(comp, p)))
            g2 = adsk.fusion.JointGeometry.createByPoint(
                body_comp.constructionPoints.add(_point_input(body_comp, p)))
            ji = root.joints.createInput(g1, g2)
            if kind == 'revolute':
                ji.setAsRevoluteJointMotion(
                    adsk.fusion.JointDirections.YAxisJointDirection)
            else:
                ji.setAsSliderJointMotion(
                    adsk.fusion.JointDirections.ZAxisJointDirection)
            j = root.joints.add(ji)
            j.name = label
            log.append('joint ok: %s' % label)
        except Exception as e:
            log.append('joint skipped (%s): %s' % (label, e))


def _point_input(comp, p):
    ci = comp.constructionPoints.createInput()
    ci.setByPoint(p)
    return ci


def run(context):
    app = adsk.core.Application.get()
    ui = app.userInterface
    try:
        app.documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType)
        design = adsk.fusion.Design.cast(app.activeProduct)
        design.designType = adsk.fusion.DesignTypes.ParametricDesignType
        root = design.rootComponent
        root.name = 'Drillbotics gripper'

        log = []
        comps = {}
        for name, ops in PARTS.items():
            occ = root.occurrences.addNewComponent(adsk.core.Matrix3D.create())
            comp = occ.component
            comp.name = name
            body = build_part(comp, name, ops, log)
            comps[name] = comp

            want = EXPECTED_CM3[name]
            got = body.volume if body else 0.0   # Fusion reports volume in cm3
            err = abs(got - want) / want if want else 0.0
            log.append('%-8s %6.1f cm3 built, %6.1f expected  %s'
                       % (name, got, want,
                          'match' if err < 2e-3 else 'MISMATCH %.2f%%' % (err * 100)))

        add_joints(root, comps, log)

        bad = [l for l in log if 'MISMATCH' in l]
        head = ('Gripper built: %d components.\\n\\n' % len(comps)) + \\
               ('ALL VOLUMES MATCH THE VERIFIED MODEL.\\n\\n' if not bad
                else '%d COMPONENT(S) DO NOT MATCH - do not trust this build.\\n\\n' % len(bad))
        ui.messageBox(head + '\\n'.join(log), 'Drillbotics gripper')

    except:
        if ui:
            ui.messageBox('Build failed:\\n%s' % traceback.format_exc(),
                          'Drillbotics gripper')
`;

// Volume comparison is the real check: Fusion recomputes it from its own
// kernel, so a silently mirrored or mis-sensed feature shows up as a number.
const file = path.join(OUT, 'GripperBuild.py');
fs.writeFileSync(file, header);

// Fusion needs a manifest beside the script before it will list it. Written
// here so the project folder can be registered in Fusion directly, rather
// than copied into Fusion's own Scripts directory where it would quietly go
// stale the next time this emitter runs.
fs.writeFileSync(path.join(OUT, 'GripperBuild.manifest'), JSON.stringify({
  autodeskProduct: 'Fusion360',
  type: 'script',
  author: 'Prathamesh Bedre',
  description: { '': 'Builds the Drillbotics gripper as eight components with a full feature tree.' },
  supportedOS: 'windows|mac',
  editEnabled: true,
}, null, 4) + '\n');

console.log('--- parts ---');
for (const r of report)
  console.log(`  ${r.name.padEnd(7)} ${String(r.ops).padStart(3)} ops -> ` +
    `${String(r.emitted).padStart(3)} features  ${r.cm3.toFixed(1).padStart(5)} cm3`);

const worst = AREA_CHECKS.reduce((a, c) => (c.err > a.err ? c : a), AREA_CHECKS[0]);
const bad = AREA_CHECKS.filter(c => c.err > 1e-4);
console.log(`\nprofile area check: ${AREA_CHECKS.length} profiles, ` +
  `worst error ${(worst.err * 100).toFixed(4)}% (${worst.where})`);
console.log(bad.length
  ? `  ${bad.length} profile(s) do NOT match - the emitted curves are wrong:\n` +
    bad.slice(0, 8).map(c => `    ${c.where}: emitted ${c.net.toFixed(3)} vs ${c.want.toFixed(3)} mm2`).join('\n')
  : '  every emitted loop set reproduces the area of the profile replicad used');
if (bad.length) process.exitCode = 1;

console.log(`\nwrote ${file}`);
console.log(`${header.split('\n').length} lines, ${(fs.statSync(file).size / 1024).toFixed(0)} kB`);
