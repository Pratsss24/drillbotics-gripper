// =====================================================================
//  Drillbotics gripper - step-by-step Onshape build guide
// =====================================================================
//  Writes guide/guide.html (print it to PDF with a headless browser).
//
//  Nothing in the step list is typed by hand. Each part is rebuilt from the
//  operation list cad/model.mjs recorded, one operation at a time, and for
//  every operation the guide gets:
//    * the sketch, drawn from the real profile, with its size and position
//    * the extrude settings that put it where the model has it
//    * a view of the part as it stands after that step, and its volume
//  A step that changes nothing is dropped; a step that adds a piece not yet
//  touching the part is labelled New instead of Add, as Onshape wants it.
//
//  Run:  node cad/guide.mjs        then see the print command it echoes
// =====================================================================
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { measureVolume, drawProjection, ProjectionCamera, makeCompound, iterTopo } from 'replicad';
const solidCount = sh => [...iterTopo(sh.wrapped, 'solid')].length;
import { builders, hardware, startRecording, PARAMS, setPose, geom } from './model.mjs';

startRecording();
const OUT = fileURLToPath(new URL('../guide/', import.meta.url));
fs.mkdirSync(OUT, { recursive: true });
const { MECH } = PARAMS;

const f1 = n => (Math.abs(n) < 5e-4 ? '0' : String(Math.round(n * 100) / 100));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const xy = p => (Array.isArray(p) ? p : [p.x, p.y]);

// ------------------------------------------------------------------ views
const EYE = [1, -1, 0.75];
const CAM = new ProjectionCamera([0, 0, 0], EYE, [1, 1, 0]);
function view(shape, { w = 250, h = 230, hidden = false, extra = '' } = {}) {
  const pr = drawProjection(shape, CAM);
  const b = pr.visible.boundingBox.bounds;
  const pad = 3, x0 = b[0][0] - pad, y0 = -b[1][1] - pad;
  const vw = b[1][0] - b[0][0] + 2 * pad, vh = b[1][1] - b[0][1] + 2 * pad;
  const sw = Math.max(vw / w, vh / h) * 1.1;
  const paths = l => l.flat(3).map(d => `<path d="${d}"/>`).join('');
  return `<svg class="iso" viewBox="${f1(x0)} ${f1(y0)} ${f1(vw)} ${f1(vh)}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet">` +
    (hidden ? `<g fill="none" stroke="#b9bec6" stroke-width="${f1(sw * 0.6)}" stroke-dasharray="${f1(sw * 3)} ${f1(sw * 2)}">${paths(pr.hidden.toSVGPaths())}</g>` : '') +
    `<g fill="none" stroke="#1d2530" stroke-width="${f1(sw)}" stroke-linejoin="round" stroke-linecap="round">${paths(pr.visible.toSVGPaths())}</g>${extra}</svg>`;
}

// ------------------------------------------------------------ sketch maths
function circle3(a, m, b) {
  const d = 2 * (a[0] * (m[1] - b[1]) + m[0] * (b[1] - a[1]) + b[0] * (a[1] - m[1]));
  const s = p => p[0] * p[0] + p[1] * p[1];
  const cx = (s(a) * (m[1] - b[1]) + s(m) * (b[1] - a[1]) + s(b) * (a[1] - m[1])) / d;
  const cy = (s(a) * (b[0] - m[0]) + s(m) * (a[0] - b[0]) + s(b) * (m[0] - a[0])) / d;
  return { c: [cx, cy], r: Math.hypot(a[0] - cx, a[1] - cy) };
}

// A profile as loops of segments: { a, b, line } or { a, b, c, r, ccw, m }
function loopsOf(prof) {
  const bps = prof.innerShape.blueprints ?? [prof.innerShape];
  return bps.map(bp => bp.curves.map(cv => {
    const a = xy(cv.firstPoint), b = xy(cv.lastPoint);
    if (cv.geomType === 'LINE') return { a, b, line: true };
    const m = xy(cv.value((cv.firstParameter + cv.lastParameter) / 2));
    const { c, r } = circle3(a, m, b);
    const ccw = (m[0] - a[0]) * (b[1] - m[1]) - (m[1] - a[1]) * (b[0] - m[0]) > 0;
    return { a, b, m, c, r, ccw };
  }));
}

function classify(loop) {
  const arcs = loop.filter(s => !s.line), lines = loop.filter(s => s.line);
  if (!lines.length && arcs.every(s => Math.hypot(s.c[0] - arcs[0].c[0], s.c[1] - arcs[0].c[1]) < 1e-4 && Math.abs(s.r - arcs[0].r) < 1e-4))
    return { kind: 'circle', c: arcs[0].c, r: arcs[0].r };
  const ortho = lines.every(s => Math.abs(s.a[0] - s.b[0]) < 1e-6 || Math.abs(s.a[1] - s.b[1]) < 1e-6);
  const xs = loop.flatMap(s => [s.a[0], s.b[0]]), ys = loop.flatMap(s => [s.a[1], s.b[1]]);
  const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  if (ortho && lines.length === 4 && !arcs.length) return { kind: 'rect', box };
  if (ortho && lines.length === 4 && arcs.length === 4 && arcs.every(s => Math.abs(s.r - arcs[0].r) < 1e-4))
    return { kind: 'rrect', box, r: arcs[0].r };
  return { kind: 'path', box };
}

const AX = { XZ: ['X', 'Z', 'Front'], XY: ['X', 'Y', 'Top'], YZ: ['Y', 'Z', 'Right'] };

function sketchFigure(loops, frame) {
  const [hN, vN] = AX[frame];
  const pts = loops.flat().flatMap(s => (s.line ? [s.a, s.b] : [s.a, s.b, s.m]));
  let x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0]));
  let y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
  for (const l of loops) { const c = classify(l); if (c.kind === 'circle') { x0 = Math.min(x0, c.c[0] - c.r); x1 = Math.max(x1, c.c[0] + c.r); y0 = Math.min(y0, c.c[1] - c.r); y1 = Math.max(y1, c.c[1] + c.r); } }
  const w = x1 - x0, h = y1 - y0, span = Math.max(w, h, 6);
  const m = span * 0.3, u = span / 72;               // margin, and 1 "pen unit"
  const vb = [x0 - m, -y1 - m, w + 2 * m, h + 2 * m];
  const P = p => `${f1(p[0])} ${f1(-p[1])}`;
  let d = '';
  for (const l of loops) {
    const c = classify(l);
    if (c.kind === 'circle') { d += `M ${P([c.c[0] - c.r, c.c[1]])} a ${f1(c.r)} ${f1(c.r)} 0 1 0 ${f1(2 * c.r)} 0 a ${f1(c.r)} ${f1(c.r)} 0 1 0 ${f1(-2 * c.r)} 0 Z `; continue; }
    d += `M ${P(l[0].a)} `;
    for (const s of l) {
      if (s.line) { d += `L ${P(s.b)} `; continue; }
      let sw = Math.atan2(s.b[1] - s.c[1], s.b[0] - s.c[0]) - Math.atan2(s.a[1] - s.c[1], s.a[0] - s.c[0]);
      if (s.ccw) while (sw <= 0) sw += 2 * Math.PI; else while (sw >= 0) sw -= 2 * Math.PI;
      d += `A ${f1(s.r)} ${f1(s.r)} 0 ${Math.abs(sw) > Math.PI ? 1 : 0} ${s.ccw ? 0 : 1} ${P(s.b)} `;
    }
    d += 'Z ';
  }
  const fs_ = 4.2 * u, t = (x, y, s, a = 'middle', cls = '') => `<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(fs_)}" text-anchor="${a}" class="${cls}">${esc(s)}</text>`;
  const g = [];
  // axes through the origin, if the origin is anywhere near the figure
  const inX = 0 > vb[0] && 0 < vb[0] + vb[2], inY = 0 > vb[1] && 0 < vb[1] + vb[3];
  if (inX) g.push(`<line x1="0" y1="${f1(vb[1])}" x2="0" y2="${f1(vb[1] + vb[3])}" class="axis"/>`);
  if (inY) g.push(`<line x1="${f1(vb[0])}" y1="0" x2="${f1(vb[0] + vb[2])}" y2="0" class="axis"/>`);
  if (inX && inY) g.push(`<circle cx="0" cy="0" r="${f1(1.3 * u)}" class="org"/>`, t(1.8 * u, -1.8 * u, 'origin', 'start', 'dim'));
  g.push(`<path d="${d}" class="prof" stroke-width="${f1(1.1 * u)}"/>`);
  // overall size, below and to the left
  const yb = -y0 + m * 0.42, xl = x0 - m * 0.42;
  g.push(`<line x1="${f1(x0)}" y1="${f1(yb)}" x2="${f1(x1)}" y2="${f1(yb)}" class="dl"/>`,
    `<line x1="${f1(x0)}" y1="${f1(-y0 + u)}" x2="${f1(x0)}" y2="${f1(yb + 2 * u)}" class="dl"/>`, `<line x1="${f1(x1)}" y1="${f1(-y0 + u)}" x2="${f1(x1)}" y2="${f1(yb + 2 * u)}" class="dl"/>`,
    t((x0 + x1) / 2, yb + fs_ * 1.05, `${f1(w)}`, 'middle', 'dim'),
    t(x0, yb + fs_ * 2.2, `${hN} ${f1(x0)}`, 'middle', 'pos'), t(x1, yb + fs_ * 2.2, `${hN} ${f1(x1)}`, 'middle', 'pos'));
  g.push(`<line x1="${f1(xl)}" y1="${f1(-y0)}" x2="${f1(xl)}" y2="${f1(-y1)}" class="dl"/>`,
    `<line x1="${f1(x0 - u)}" y1="${f1(-y0)}" x2="${f1(xl - 2 * u)}" y2="${f1(-y0)}" class="dl"/>`, `<line x1="${f1(x0 - u)}" y1="${f1(-y1)}" x2="${f1(xl - 2 * u)}" y2="${f1(-y1)}" class="dl"/>`,
    `<text x="${f1(xl - fs_ * 0.5)}" y="${f1(-(y0 + y1) / 2)}" font-size="${f1(fs_)}" text-anchor="middle" class="dim" transform="rotate(-90 ${f1(xl - fs_ * 0.5)} ${f1(-(y0 + y1) / 2)})">${f1(h)}</text>`,
    t(vb[0] + u, -y0 + fs_ * 0.35, `${vN} ${f1(y0)}`, 'start', 'pos'), t(vb[0] + u, -y1 + fs_ * 0.35, `${vN} ${f1(y1)}`, 'start', 'pos'));
  // numbered vertices for a free-form outline
  let n = 0;
  for (const l of loops) if (classify(l).kind === 'path' && l.length <= 60)
    for (const s of l) { n++; g.push(`<circle cx="${f1(s.a[0])}" cy="${f1(-s.a[1])}" r="${f1(0.7 * u)}" class="vx"/>`, `<text x="${f1(s.a[0] + 1.2 * u)}" y="${f1(-s.a[1] - 1.0 * u)}" font-size="${f1(3.1 * u)}" class="vn">${n}</text>`); }
  g.push(t(vb[0] + vb[2] - u, vb[1] + fs_, `${hN} →   ${vN} ↑`, 'end', 'pos'));
  return `<svg class="sk" viewBox="${vb.map(f1).join(' ')}" width="250" height="230" preserveAspectRatio="xMidYMid meet" style="--u:${f1(u)}">${g.join('')}</svg>`;
}

function sketchText(loops, frame) {
  const [hN, vN] = AX[frame];
  const pt = p => `(${f1(p[0])}, ${f1(p[1])})`;
  const out = [];
  let n = 0;
  for (const l of loops) {
    const c = classify(l);
    if (c.kind === 'circle') out.push(`<b>Circle</b> Ø${f1(2 * c.r)}, centre ${pt(c.c)}`);
    else if (c.kind === 'rect') out.push(`<b>Corner rectangle</b> ${f1(c.box[2] - c.box[0])} × ${f1(c.box[3] - c.box[1])}, from ${pt(c.box)} to ${pt(c.box.slice(2))}`);
    else if (c.kind === 'rrect') out.push(`<b>Corner rectangle</b> ${f1(c.box[2] - c.box[0])} × ${f1(c.box[3] - c.box[1])}, from ${pt(c.box)} to ${pt(c.box.slice(2))}, then <b>Sketch fillet</b> R${f1(c.r)} on all four corners`);
    else {
      const rows = l.map(s => { n++; return `<tr><td>${n}</td><td>${pt(s.a)}</td><td>${s.line ? 'line' : `arc R${f1(s.r)}, centre ${pt(s.c)}`}</td></tr>`; });
      out.push(`<b>Closed outline</b>, ${l.length} segments. Start at point ${n - l.length + 1} and go round; each row is the segment that <i>leaves</i> that point.` +
        `<table class="pts"><tr><th>#</th><th>${hN}, ${vN}</th><th>to the next point by</th></tr>${rows.join('')}</table>`);
    }
  }
  return out.map(s => `<div class="shape">${s}</div>`).join('');
}

// --------------------------------------------------------------- replay
const solidOf = o => {
  if (o.loft) {
    const [lo, hi] = o.loft.map(p => p.clone());
    return o.frame === 'XY'
      ? lo.sketchOnPlane('XY', o.a).loftWith(hi.sketchOnPlane('XY', o.b), { ruled: true })
      : hi.sketchOnPlane('XY', 0).loftWith(lo.sketchOnPlane('XY', o.b - o.a), { ruled: true })
          .rotate(90, [0, 0, 0], [1, 0, 0]).translate([0, o.b, 0]);
  }
  const p = o.prof.clone();
  return o.frame === 'XY' ? p.sketchOnPlane('XY', o.a).extrude(o.b - o.a)
    : o.frame === 'YZ' ? p.sketchOnPlane('YZ', o.a).extrude(o.b - o.a)
    : p.sketchOnPlane('XY').extrude(o.b - o.a).rotate(90, [0, 0, 0], [1, 0, 0]).translate([0, o.b, 0]);
};
const widthOf = prof => { const b = prof.boundingBox.bounds; return b[1][0] - b[0][0]; };

// Onshape's default extrude direction is along the plane normal: Front -Y, Top +Z, Right +X.
const NORMAL = { XZ: ['Y', -1], XY: ['Z', 1], YZ: ['X', 1] };

function stepsFor(key, solidFull) {
  const ops = solidFull.__ops ?? [];
  const steps = [];
  let cur = null, vol = 0;
  for (const o of ops) {
    const piece = solidOf(o);
    let kind = cur === null ? 'New' : o.op === 'sub' ? 'Remove' : 'Add';
    const before = cur === null ? 0 : solidCount(cur);
    const next = cur === null ? piece : o.op === 'sub' ? cur.cut(piece) : cur.fuse(piece);
    // Add merges anything it touches, face contact included. It is only New
    // when the piece ends up as a separate body, to be joined by a later step.
    if (kind === 'Add' && solidCount(next) > before) kind = 'New';
    const v = measureVolume(next);
    if (cur !== null && Math.abs(v - vol) < 1e-3) continue;        // changes nothing: not a step
    cur = next; vol = v;

    // what to sketch, and from where to where it is extruded
    let prof = o.prof, from = o.a, to = o.b, draft = null;
    if (o.loft) {
      const [pa, pb] = o.loft, wa = widthOf(pa), wb = widthOf(pb);
      [prof, from, to] = wa > wb ? [pa, o.a, o.b] : [pb, o.b, o.a];
      draft = Math.atan(Math.abs(wa - wb) / 2 / Math.abs(o.b - o.a)) * 180 / Math.PI;
    }
    const loops = loopsOf(prof);
    steps.push({ frame: o.frame, loops, kind, from, to, draft, vol: v, img: view(cur.clone()) });
  }
  return { steps, solid: cur, vol };
}

function extrudeText(s) {
  const [ax, sgn] = NORMAL[s.frame];
  const d = s.to - s.from, flip = d * sgn < 0;
  const rows = [
    ['Result', `<b>${s.kind}</b>${s.kind === 'New' ? '' : s.kind === 'Add' ? ' (merges into the part)' : ' (cuts the part)'}`],
    ['End type', 'Blind'],
    ['Depth', `<b>${f1(Math.abs(d))} mm</b>`],
    ['Direction', `toward ${d > 0 ? '+' : '−'}${ax}${flip ? ' — click the flip arrow' : ' (the default)'}`],
  ];
  if (Math.abs(s.from) > 1e-9)
    rows.push(['Starting offset', `on, Blind, <b>${f1(Math.abs(s.from))} mm</b> toward ${s.from > 0 ? '+' : '−'}${ax}${s.from * sgn < 0 ? ' — flip its arrow' : ''}`]);
  if (s.draft) rows.push(['Draft', `on, <b>${f1(s.draft)}°</b>, tapering inward`]);
  rows.push(['So the solid spans', `${ax} = ${f1(Math.min(s.from, s.to))} to ${f1(Math.max(s.from, s.to))}`]);
  return `<table class="ex">${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
}

// ---------------------------------------------------------------- content
const TABS = [
  { tab: 'Body', parts: [['body', 'Body']],
    intro: `The one large printed part: mounting flange, PCB bay, servo bay, slider rails and the two-plate clevis that carries the four ground pivots. It is long but repetitive — almost every step is a rectangle or a circle. Work through it in order; later cuts rely on earlier solids being there.` },
  { tab: 'Servo DS3218MG', parts: [['servo', 'Servo DS3218MG']],
    intro: `An envelope model of the servo, so you can check it fits. It is a bought part: if you can get the maker's STEP file, import that into this tab instead and skip these steps.` },
  { tab: 'Servo crank', parts: [['crank', 'Servo crank']],
    intro: `The arm on the servo shaft, with the pin that rides in the slider's slot. Crank radius is ${MECH.r2} mm.` },
  { tab: 'Yoke slider', parts: [['slider', 'Yoke slider']],
    intro: `The Scotch-yoke slider: a plate with a transverse slot for the crank pin, and two lugs that carry the coupler links. It travels ${2 * MECH.r2} mm along Z; these steps draw it at the closed end of travel.` },
  { tab: 'Bell cranks', parts: [['bellR', 'Bell crank R']], mirror: ['Bell crank L'],
    intro: `The driven link of each parallelogram: a ${MECH.Lp} mm link with a ${MECH.r4} mm rocker arm at ${f1(MECH.beta)}° to it. The link is drawn in the closed pose, leaning ${f1(Math.abs(MECH.closed.th))}° inboard, which is why its outline is given as points rather than as a neat rectangle.` },
  { tab: 'Idler links', parts: [['idlerR', 'Idler link R']], mirror: ['Idler link L'],
    intro: `The second link of each parallelogram, ${MECH.Lp} mm between centres and parallel to the bell crank's link, ${MECH.pitch} mm outboard of it.` },
  { tab: 'Coupler links', parts: [['linkR', 'Coupler link R']], mirror: ['Coupler link L'],
    intro: `Short links from the slider lugs to the bell-crank rocker pins, ${MECH.r3} mm between centres.` },
  { tab: 'Fingers', parts: [['fingerR', 'Finger R']], mirror: ['Finger L'],
    intro: `Each finger is a forked carrier (two cheeks straddling the links) with a blade in front of it. The blade has a bare 90° vee for round stock, a 2 mm seat for the TPU pad, and a 5 mm rounded nose for switches.` },
  { tab: 'Finger pads', parts: [['padR', 'Finger pad R (TPU)']], mirror: ['Finger pad L (TPU)'],
    intro: `A 20 × 14 × 3 mm TPU pad that sits in the blade's seat and stands 1 mm proud.` },
  { tab: 'Pins', hardware: true, mirror: true,
    intro: `Six Ø5 steel pins per side. They are bought, not printed; modelling them lets the assembly show what goes where. Each is one circle and one extrude.` },
];
const PIN_NAMES = { G1: 'Ground pivot pin inner', G2: 'Ground pivot pin outer', C1: 'Finger pin inner', C2: 'Finger pin outer', B: 'Rocker pin', S: 'Slider pin' };

setPose(MECH.closed);
{
  const q = v => `(${f1(v[0])}, ${f1(v[1])})`;
  const g1 = geom.G1(1), g2 = geom.G2(1), c1 = geom.C1(1), c2 = geom.C2(1), b = geom.rockerPin(1), sp = geom.sliderPin(1);
  const tip = h => `<div class="note"><b>An easier way to draw these outlines.</b> ${h} The point tables in the steps describe the same outline exactly, if you prefer to plot it.</div>`;
  const T = n => TABS.find(t => t.tab === n);
  T('Bell cranks').tip = tip(`Step 1, the link: draw a circle R8 centred on the ground pivot ${q(g1)} and a circle R7 centred on the finger pin ${q(c1)}. Join them with a bar 12 mm wide — a construction line between the two centres, then a line 6 mm either side of it — trim away the inside, and sketch-fillet the four junctions R3. Step 2, the rocker arm: the same again with a circle R8 on ${q(g1)}, a circle R5.5 on the rocker pin ${q(b)}, an 11 mm bar and R4 fillets.`);
  T('Idler links').tip = tip(`The link runs from the outer ground pivot ${q(g2)} to the outer finger pin ${q(c2)}. Draw a 12 mm wide bar between the two centres with a full R6 round at the ground end, a circle R7 at the finger end, trim, and fillet the two junctions at the finger end R3.`);
  T('Coupler links').tip = tip(`It is a plain slot: use the <b>Slot</b> tool on a construction line from the slider pin ${q(sp)} to the rocker pin ${q(b)}, and set the slot width to 10 mm (R5 ends).`);
}
const chapters = [], summary = [], allSolids = {};
let total = 0;
for (const T of TABS) {
  let list = T.parts;
  if (T.hardware) list = Object.keys(hardware()).filter(k => k.endsWith('R')).map(k => [k, `${PIN_NAMES[k.slice(3, -1)]} R`]);
  const blocks = [];
  let n = 0;
  for (const [key, name] of list) {
    const full = T.hardware ? hardware()[key] : builders[key]();
    const { steps, solid, vol } = stepsFor(key, full);
    allSolids[key] = solid;
    const want = measureVolume(full);
    if (Math.abs(vol - want) / want > 1e-6) throw new Error(`${key}: steps rebuild ${vol}, model has ${want}`);
    const b = full.boundingBox.bounds;
    summary.push([name, T.tab, steps.length, vol, b]);
    for (const s of steps) {
      n++; total++;
      blocks.push(`<section class="step"><h4><span class="num">${esc(T.tab)} · step ${n}</span>${list.length > 1 ? ` <span class="pn">${esc(name)}</span>` : ''}</h4>
<div class="cols"><div class="col a"><div class="lbl">${n}a · Sketch on the <b>${AX[s.frame][2]}</b> plane</div>${sketchFigure(s.loops, s.frame)}${sketchText(s.loops, s.frame)}</div>
<div class="col b"><div class="lbl">${n}b · Extrude</div>${extrudeText(s)}<div class="lbl r">Part after this step</div>${s.img}<div class="chk">Check: volume ${f1(s.vol / 1000)} cm³</div></div></div></section>`);
    }
    console.log(`${name.padEnd(26)} ${String(steps.length).padStart(3)} steps  ${(vol / 1000).toFixed(2)} cm3`);
  }
  let tail = '';
  if (T.mirror) {
    const names = T.mirror === true ? 'the six pins' : `<b>${esc(list[0][1])}</b>`;
    const res = T.mirror === true ? 'six left-hand pins' : `<b>${esc(T.mirror[0])}</b>`;
    tail = `<section class="step mir"><h4><span class="num">${esc(T.tab)} · step ${n + 1}</span> <span class="pn">Mirror to make the left side</span></h4>
<p>The left side is the right side reflected in the Right plane (X = 0). Choose <b>Mirror</b>, set it to <b>Part mirror</b>, pick ${names} as the parts to mirror and the <b>Right</b> plane as the mirror plane, and set the result to <b>New</b>. That gives ${res}. Rename ${T.mirror === true ? 'each one, swapping R for L' : 'it'} in the Parts list.</p></section>`;
  }
  chapters.push({ T, tip: T.tip ?? '', html: blocks.join('\n') + tail, steps: n + (T.mirror ? 1 : 0), names: list.map(l => l[1]) });
}

// overview pictures
const everything = () => makeCompound([...Object.entries(builders).map(([, b]) => b()), ...Object.values(hardware())]);
const closedImg = view(everything(), { w: 300, h: 380 });
setPose(MECH.open);
const openImg = view(everything(), { w: 340, h: 380 });
setPose(MECH.closed);

export const GUIDE = { chapters, summary, total, closedImg, openImg, view, f1, esc, MECH, OUT };
fs.writeFileSync(path.join(OUT, 'steps.json'), JSON.stringify({
  total, chapters: chapters.map(c => ({ tab: c.T.tab, intro: c.T.intro + '</p>' + (c.tip || '') + '<p>', steps: c.steps, names: c.names, mirror: c.T.mirror ?? null, html: c.html })),
  summary: summary.map(([name, tab, n, vol, b]) => ({ name, tab, n, vol, bb: [...b[0], ...b[1]] })), closedImg, openImg,
}));
console.log(`\n${total} sketch+extrude steps across ${chapters.length} tabs -> guide/steps.json`);
