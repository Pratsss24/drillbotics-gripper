// =====================================================================
//  Close-up pictures for a run of Body steps
// =====================================================================
//  node cad/stepviz.mjs 10 15   ->  guide/body_steps_10-15.html
//
//  Replays the Body exactly as the guide numbers it (an operation that changes
//  nothing is not a step) and, for each requested step, draws:
//    * the Front/Top view you get after pressing N, with the new sketch in orange
//    * the part before the step with the new piece in orange
//    * the part after the step
// =====================================================================
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { drawProjection, ProjectionCamera, measureVolume } from 'replicad';
import { builders, startRecording } from './model.mjs';

startRecording();
const OUT = fileURLToPath(new URL('../guide/', import.meta.url));
const [from, to] = process.argv.slice(2).map(Number);
const f1 = n => String(Math.round(n * 100) / 100);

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

// replay, numbering steps the way the guide does
const ops = builders.body().__ops;
const steps = [];
let cur = null, vol = 0;
for (const o of ops) {
  const piece = solidOf(o);
  const next = cur === null ? piece : o.op === 'sub' ? cur.cut(piece) : cur.fuse(piece);
  const v = measureVolume(next);
  if (cur !== null && Math.abs(v - vol) < 1e-3) continue;
  steps.push({ n: steps.length + 1, o, before: cur, piece, after: next, vol: v });
  cur = next; vol = v;
  if (steps.length >= to) break;
}

const cam = (dir, x) => new ProjectionCamera([0, 0, 0], dir, x);
const CAMS = {
  front:   { c: cam([0, -1, 0], [1, 0, 0]),   name: 'What you see on the <b>Front</b> plane after pressing N' },
  top:     { c: cam([0, 0, 1], [1, 0, 0]),    name: 'What you see on the <b>Top</b> plane after pressing N' },
  isoBack: { c: cam([1, 1, 0.8], [-1, 1, 0]), name: 'Turned round: from the back-right, above' },
  isoFront:{ c: cam([1, -1, 0.8], [1, 1, 0]), name: 'From the front-right, above' },
};
const proj = (shape, c) => {
  const p = drawProjection(shape, c);
  return { vis: p.visible.toSVGPaths().flat(3), hid: p.hidden.toSVGPaths().flat(3), bb: p.visible.boundingBox.bounds };
};
function fig(cK, base, tool, caption, frame) {
  const B = proj(base.clone(), CAMS[cK].c);
  const T = tool ? proj(tool.clone(), CAMS[cK].c) : null;
  // frame the view on the whole part, so every picture is at the same scale
  const b = proj(frame.clone(), CAMS[cK].c).bb, pad = 4;
  const x0 = b[0][0] - pad, y0 = -b[1][1] - pad, w = b[1][0] - b[0][0] + 2 * pad, h = b[1][1] - b[0][1] + 2 * pad;
  const P = l => l.map(d => `<path d="${d}"/>`).join('');
  return `<figure><svg viewBox="${f1(x0)} ${f1(y0)} ${f1(w)} ${f1(h)}" style="--sw:${f1(Math.max(w, h) / 420)}">
<g class="bh">${P(B.hid)}</g>${T ? `<g class="tl">${P([...T.vis, ...T.hid])}</g>` : ''}<g class="bv">${P(B.vis)}</g></svg><figcaption>${caption}</figcaption></figure>`;
}

const NORMAL = { XZ: ['Y', -1], XY: ['Z', 1] };
const finished = cur;
const sections = steps.filter(s => s.n >= from).map(s => {
  const plane = s.o.frame === 'XY' ? 'top' : 'front';
  const kind = s.o.op === 'sub' ? 'Remove' : 'Add';
  return `<section><h2>Step ${s.n} <span>${kind} · ${s.o.frame === 'XY' ? 'Top' : 'Front'} plane · volume after: ${f1(s.vol / 1000)} cm³</span></h2>
<div class="figs">${fig(plane, s.before, s.piece, CAMS[plane].name + ' — the orange outline is what you sketch', finished)}
${fig('isoBack', s.before, s.piece, CAMS.isoBack.name + ' — orange is what this step ' + (kind === 'Add' ? 'adds' : 'cuts away'), finished)}
${fig('isoBack', s.after, null, 'The part after step ' + s.n, finished)}</div></section>`;
});

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Body steps ${from}-${to}</title><style>
body{font:15px/1.5 "Segoe UI",Arial,sans-serif;color:#1c2430;background:#fff;margin:0;padding:22px 26px 50px;max-width:1240px}
h1{font-size:24px;margin:0 0 8px} h2{font-size:18px;margin:26px 0 8px;padding-bottom:5px;border-bottom:2px solid #e06a10} h2 span{font-size:13px;color:#5a6472;font-weight:500;margin-left:8px}
.figs{display:grid;grid-template-columns:repeat(3,1fr);gap:14px} figure{margin:0;border:1px solid #d8dce2;border-radius:8px;padding:8px;background:#fafbfc}
svg{width:100%;height:330px;display:block} figcaption{font-size:12.5px;color:#5a6472;text-align:center;margin-top:4px}
.bv path{fill:none;stroke:#2a323d;stroke-width:var(--sw);stroke-linejoin:round}
.bh path{fill:none;stroke:#c3c8cf;stroke-width:calc(var(--sw)*.6);stroke-dasharray:calc(var(--sw)*4) calc(var(--sw)*3)}
.tl path{fill:none;stroke:#e06a10;stroke-width:calc(var(--sw)*2.6);stroke-linejoin:round}
</style></head><body><h1>Body steps ${from}–${to}, pictured</h1>${sections.join('\n')}</body></html>`;
const file = path.join(OUT, `body_steps_${from}-${to}.html`);
fs.writeFileSync(file, html);
console.log(`wrote ${file}`);
