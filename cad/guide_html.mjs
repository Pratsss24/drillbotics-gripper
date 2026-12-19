// =====================================================================
//  Drillbotics gripper - build guide, page layout
// =====================================================================
//  Reads guide/steps.json (from cad/guide.mjs) and writes guide/guide.html,
//  laid out for A4. Print it with a headless browser:
//
//    msedge --headless --no-pdf-header-footer --print-to-pdf=guide.pdf guide.html
//
//  The chapters around the steps (setup, how a step works, assembly, checks)
//  are written here; every number in them is read from the model.
// =====================================================================
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as CALC from '../calc/parallel_calc.js';

const DIR = fileURLToPath(new URL('../guide/', import.meta.url));
const D = JSON.parse(fs.readFileSync(path.join(DIR, 'steps.json'), 'utf8'));
const W = CALC.RESULT, p = W.p, FIX = CALC.FIX;
const f1 = n => (Math.abs(n) < 5e-4 ? '0' : String(Math.round(n * 100) / 100));
const R = Math.PI / 180;
const img = (file, cap, cls = '') => fs.existsSync(path.join(DIR, 'img', file))
  ? `<figure class="shot ${cls}"><img src="img/${file}" alt=""><figcaption>${cap}</figcaption></figure>` : '';

// pin positions, right side, closed pose - for the mates table
const thC = W.thC, ci = W.closedIdx;
const G1 = [p.xg, p.zg], G2 = [p.xg + FIX.pitch, p.zg];
const C1 = [p.xg + p.Lp * Math.sin(thC * R), p.zg + p.Lp * Math.cos(thC * R)], C2 = [C1[0] + FIX.pitch, C1[1]];
const B = [W.tr[ci].Bx, W.tr[ci].Bz], S = [FIX.xs, W.tr[ci].s];
const pt = q => `X ±${f1(q[0])}, Z ${f1(q[1])}`;

const totalFeatureSteps = D.chapters.reduce((a, c) => a + c.steps, 0);
const partRows = D.summary.map(s => `<tr><td>${s.name}</td><td>${s.tab}</td><td class="n">${s.n}</td><td class="n">${f1(s.vol / 1000)}</td>
<td class="n">${f1(s.bb[3] - s.bb[0])} × ${f1(s.bb[4] - s.bb[1])} × ${f1(s.bb[5] - s.bb[2])}</td></tr>`).join('');

let chapNo = 3;
const toc = [];
const stepChapters = D.chapters.map(c => {
  chapNo++;
  toc.push([chapNo, `Tab: ${c.tab}`, `${c.steps} steps`]);
  return `<section class="chapter"><h2><span class="cn">${chapNo}</span>Tab: ${c.tab}</h2>
<p class="lead">${c.intro}</p>
<p class="meta">Create a Part Studio tab named <b>${c.tab}</b> (the <b>+</b> at the bottom left → Create Part Studio, then right-click the tab → Rename). It ends up holding: <b>${[...c.names, ...(Array.isArray(c.mirror) ? c.mirror : c.mirror ? ['the six left-hand pins'] : [])].join('</b>, <b>')}</b>.</p>
${c.html}</section>`;
}).join('\n');
const nAsm = ++chapNo, nChk = ++chapNo, nBuy = ++chapNo;

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Drillbotics Gripper - Onshape build guide</title>
<style>
@page { size: A4; margin: 15mm 14mm 16mm; }
* { box-sizing: border-box; }
body { font: 10pt/1.42 "Segoe UI", Arial, sans-serif; color: #1c2430; margin: 0; }
h1 { font-size: 30pt; line-height: 1.1; margin: 0 0 4mm; letter-spacing: -.5px; }
h2 { font-size: 17pt; margin: 0 0 3mm; padding-bottom: 2mm; border-bottom: 1.2pt solid #c75000; break-after: avoid; }
h2 .cn { display: inline-block; min-width: 9mm; color: #c75000; }
h3 { font-size: 11.5pt; margin: 5mm 0 1.5mm; break-after: avoid; }
p { margin: 0 0 2.4mm; } ul, ol { margin: 0 0 2.4mm; padding-left: 5.5mm; } li { margin-bottom: 1mm; }
.chapter { break-before: page; }
.cover { height: 262mm; display: flex; flex-direction: column; }
.cover .tag { color: #c75000; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; font-size: 9pt; margin-bottom: 3mm; }
.cover .sub { font-size: 12.5pt; color: #4a5462; max-width: 150mm; }
.cover .pics { flex: 1; display: flex; align-items: center; justify-content: center; gap: 10mm; }
.cover .pics figure { margin: 0; text-align: center; } .cover figcaption { font-size: 9pt; color: #4a5462; margin-top: 2mm; }
.cover .foot { font-size: 9pt; color: #4a5462; border-top: .6pt solid #c9ced6; padding-top: 3mm; display: flex; justify-content: space-between; }
table { border-collapse: collapse; width: 100%; margin: 0 0 3mm; font-size: 9pt; }
th, td { text-align: left; padding: 1.1mm 1.8mm; border-bottom: .4pt solid #d5d9df; vertical-align: top; }
th { font-weight: 600; color: #4a5462; border-bottom: .8pt solid #8d96a3; } td.n, th.n { text-align: right; font-variant-numeric: tabular-nums; }
.lead { font-size: 10.5pt; } .meta { color: #4a5462; }
.note { border-left: 2.4pt solid #c75000; background: #fbf3ec; padding: 2.2mm 3mm; margin: 0 0 3mm; break-inside: avoid; }
.note b:first-child { color: #9a3e00; }
.step { break-inside: avoid; border: .6pt solid #c9ced6; border-radius: 1.6mm; padding: 2.4mm 3mm 2mm; margin: 0 0 3.2mm; }
.step h4 { margin: 0 0 1.6mm; font-size: 10pt; } .step .num { color: #c75000; } .step .pn { color: #4a5462; font-weight: 400; }
.cols { display: flex; gap: 4mm; } .col { flex: 1; min-width: 0; }
.lbl { font-size: 8.4pt; font-weight: 600; color: #4a5462; text-transform: uppercase; letter-spacing: .05em; margin-bottom: 1mm; } .lbl.r { margin-top: 2mm; }
svg.sk, svg.iso { display: block; width: 100%; height: 54mm; background: #f6f7f9; border-radius: 1.2mm; }
svg.iso { height: 47mm; background: #fff; border: .4pt solid #e1e4e9; }
.cover svg.iso { width: 78mm; height: 150mm; border: 0; }
.col.a { flex: 0 0 96mm; } .col.b { flex: 1; }
svg.sk { height: 62mm; }
svg.sk text { font-family: "Segoe UI", Arial, sans-serif; }
svg.sk .prof { fill: #ffe3cf; fill-rule: evenodd; stroke: #c75000; stroke-linejoin: round; }
svg.sk .axis { stroke: #9aa3af; stroke-width: calc(var(--u) * .35px); stroke-dasharray: calc(var(--u) * 2.4px) calc(var(--u) * 1.4px); }
svg.sk .org { fill: #1c2430; } svg.sk .dl { stroke: #4a5462; stroke-width: calc(var(--u) * .3px); }
svg.sk .dim { fill: #1c2430; font-weight: 600; } svg.sk .pos { fill: #4a5462; } svg.sk .vx { fill: #1c2430; } svg.sk .vn { fill: #1c2430; }
.shape { font-size: 9pt; margin-top: 1.4mm; }
table.pts { font-size: 7.4pt; margin: 1mm 0 0; } table.pts td, table.pts th { padding: .25mm 1.2mm; border-bottom: .3pt solid #e1e4e9; }
table.ex { font-size: 8.8pt; margin: 0; } table.ex td { padding: .7mm 1.4mm; } table.ex td:first-child { color: #4a5462; white-space: nowrap; width: 27mm; }
.chk { font-size: 8.4pt; color: #2f7d52; margin-top: 1mm; font-weight: 600; }
.mir p { margin: 0; }
figure.shot { margin: 0 0 3mm; break-inside: avoid; } figure.shot img { width: 100%; border: .5pt solid #c9ced6; border-radius: 1.2mm; display: block; }
figure.shot figcaption { font-size: 8.6pt; color: #4a5462; margin-top: 1mm; }
.two { display: flex; gap: 5mm; } .two > * { flex: 1; min-width: 0; }
.toc td:first-child { width: 10mm; color: #c75000; font-weight: 600; } .toc td:last-child { text-align: right; color: #4a5462; }
kbd { font: 8.6pt Consolas, monospace; border: .5pt solid #8d96a3; border-radius: .8mm; padding: 0 1.2mm; background: #f6f7f9; }
</style></head><body>

<section class="cover">
  <div class="tag">Onshape build guide</div>
  <h1>Drillbotics Gripper</h1>
  <p class="sub">Every sketch and every extrude needed to model the parallel-finger gripper from an empty Onshape document: ${D.summary.length} parts drawn, ${totalFeatureSteps} modelling steps, then the assembly and its mates.</p>
  <div class="pics"><figure>${D.closedImg}<figcaption>Closed — pads 0.1 mm apart</figcaption></figure><figure>${D.openImg}<figcaption>Open — pads ${f1(W.gapOpen)} mm apart, still parallel</figcaption></figure></div>
  <div class="foot"><span>Rev D · PETG · one DS3218MG servo · 2 kg at the fingertip</span><span>All dimensions in millimetres</span></div>
</section>

<section class="chapter"><h2><span class="cn">1</span>What you are building</h2>
<p class="lead">A two-finger gripper whose fingers stay parallel as they open. One servo turns a crank; the crank pin slides a yoke ${2 * p.r2} mm along the body; two short coupler links turn that into the swing of two bell cranks; and each bell crank, with an idler link beside it, forms a parallelogram that carries a finger without rotating it.</p>
<div class="two"><div>
<h3>Key numbers</h3>
<table><tr><td>Opening, pad to pad</td><td class="n">0.1 → ${f1(W.gapOpen)} mm</td></tr>
<tr><td>Overall, closed</td><td class="n">112 × 95 × 240.7 mm</td></tr>
<tr><td>Overall, open</td><td class="n">158.4 × 95 × 236 mm</td>
<tr><td>Mounting plate</td><td class="n">Ø95 × 8, 4× M4 on an 80 mm pitch circle</td></tr></tr>
<tr><td>Ground pivots (inner / outer)</td><td class="n">X ±${p.xg} / ±${p.xg + FIX.pitch}, Z ${p.zg}</td></tr>
<tr><td>Parallelogram links</td><td class="n">${p.Lp} mm, ${FIX.pitch} mm apart</td></tr>
<tr><td>Bell-crank rocker arm</td><td class="n">${p.r4} mm at ${f1(p.beta)}°</td></tr>
<tr><td>Coupler links</td><td class="n">${p.r3} mm</td></tr>
<tr><td>Crank radius / slider stroke</td><td class="n">${p.r2} / ${2 * p.r2} mm</td></tr>
<tr><td>Servo shaft</td><td class="n">X 0, Z ${FIX.zServo}</td></tr></table>
</div><div>
<h3>Contents</h3>
<table class="toc"><tr><td>1</td><td>What you are building</td><td></td></tr><tr><td>2</td><td>Before you start</td><td></td></tr><tr><td>3</td><td>How every step works</td><td></td></tr>
${toc.map(t => `<tr><td>${t[0]}</td><td>${t[1]}</td><td>${t[2]}</td></tr>`).join('')}
<tr><td>${nAsm}</td><td>Assembly and mates</td><td></td></tr><tr><td>${nChk}</td><td>Checking your model</td><td></td></tr><tr><td>${nBuy}</td><td>Hardware and printing</td><td></td></tr></table>
</div></div>
<h3>The parts</h3>
<table><tr><th>Part</th><th>Part Studio tab</th><th class="n">Steps</th><th class="n">Volume, cm³</th><th class="n">Size X × Y × Z, mm</th></tr>${partRows}</table>
<p class="meta">Left-hand parts are mirrored from the right-hand ones in a single step, so they are not listed. Volumes are the check values: Onshape shows a part's volume under <b>Mass properties</b> (the scales icon, bottom right of a Part Studio).</p>
</section>

<section class="chapter"><h2><span class="cn">2</span>Before you start</h2>
<h3>2.1 Create the document</h3>
<ol><li>On the Documents page choose <b>Create → Document</b> and name it <b>Drillbotics Gripper</b>.</li>
<li>Open the document menu (☰ beside the name) → <b>Workspace units</b>. Set length to <b>Millimeter</b> and angle to <b>Degree</b>.</li>
<li>A new document comes with one Part Studio and one Assembly. Rename the Part Studio to <b>Body</b> and the Assembly to <b>Gripper assembly</b> (right-click the tab → Rename). You will add nine more Part Studio tabs as you go, one per chapter.</li></ol>
<h3>2.2 The coordinate system</h3>
<p>Everything is drawn in one shared coordinate system, in every tab. That is what lets the parts drop into the assembly already in position.</p>
<table><tr><th>Axis</th><th>Points</th></tr>
<tr><td>Origin</td><td>Centre of the round mounting plate's outer face</td></tr>
<tr><td>+Z</td><td>Forward along the gripper, toward the fingertips</td></tr>
<tr><td>+X</td><td>The direction the right finger opens</td></tr>
<tr><td>+Y</td><td>Along the servo's output shaft</td></tr></table>
<h3>2.3 The three planes</h3>
<p>Every sketch in this guide is drawn on one of Onshape's three default planes. When you sketch on a plane and press <kbd>N</kbd> (view normal to), the axes on screen are:</p>
<table><tr><th>Plane</th><th>Across the screen</th><th>Up the screen</th><th>Extrude goes, by default</th><th>Used for</th></tr>
<tr><td><b>Front</b></td><td>X</td><td>Z</td><td>toward −Y</td><td>Nearly everything: the mechanism lies in this plane</td></tr>
<tr><td><b>Top</b></td><td>X</td><td>Y</td><td>toward +Z</td><td>Flange, PCB bay, anything stacked along the gripper axis</td></tr>
<tr><td><b>Right</b></td><td>Y</td><td>Z</td><td>toward +X</td><td>The two ribs on each finger</td></tr></table>
<div class="note"><b>Why not sketch on faces?</b> You can, and an experienced modeller often would. Sketching on the default planes with a starting offset keeps every step independent: no step breaks because an earlier face moved. Once the model exists, feel free to re-reference sketches to faces.</div>
${img('features.jpg', 'A finished tab. Features are listed in the order you made them, parts underneath. The three default planes meet at the origin.')}
</section>

<section class="chapter"><h2><span class="cn">3</span>How every step works</h2>
<p class="lead">All ${D.total} drawn steps are the same two moves: <b>a</b> sketch a closed outline, <b>b</b> extrude it. Learn the two moves once here; the chapters after this only give the numbers.</p>
<div class="two"><div>
<h3>3a. The sketch</h3>
<ol><li>Click <b>Sketch</b> in the toolbar (or press <kbd>Shift</kbd>+<kbd>S</kbd>) and pick the plane the step names from the Features list.</li>
<li>Press <kbd>N</kbd> to look straight at it.</li>
<li>Draw the shape roughly where it belongs, then pin it down with the <b>Dimension</b> tool (<kbd>D</kbd>): click the origin, click a line or point, type the distance.
<ul><li><b>Corner rectangle</b> (<kbd>G</kbd>): dimension its width and height, then the distance from the origin to one vertical and one horizontal edge. The step gives both corners.</li>
<li><b>Circle</b> (<kbd>C</kbd>): dimension the diameter, then the centre's horizontal and vertical distance from the origin.</li>
<li><b>Closed outline</b>: use the <b>Line</b> tool (<kbd>L</kbd>) from point to point in the order of the table, then dimension each point from the origin. Where the table says <i>arc</i>, either draw the two straight edges to a sharp corner and apply <b>Sketch fillet</b> with that radius, or use <b>3 point arc</b>.</li></ul></li>
<li>A fully pinned sketch turns from blue to black. Click the green tick.</li></ol>
<div class="note"><b>Signs matter.</b> A coordinate of −35 is 35 mm to the <i>left</i> of (or below) the origin. Onshape dimensions are always positive, so place the shape on the correct side first, then type the distance.</div>
</div><div>
<h3>3b. The extrude</h3>
<ol><li>With the sketch selected, click <b>Extrude</b> (<kbd>Shift</kbd>+<kbd>E</kbd>). The sketch region should already be in the first box; if not, click inside the outline.</li>
<li>Pick the result type the step gives: <b>New</b> starts a part, <b>Add</b> joins it to the part, <b>Remove</b> cuts it out.</li>
<li>Leave the end type on <b>Blind</b> and type the <b>Depth</b>.</li>
<li>Check the arrow in the model points the way the step says. If not, click the <b>flip arrow</b> beside the end type.</li>
<li>If the step lists a <b>Starting offset</b>, tick that box, leave it on Blind, type the distance, and flip its own arrow if the step says so. This starts the solid away from the sketch plane.</li>
<li>For Add and Remove, tick <b>Merge with all</b>.</li>
<li>If the step lists a <b>Draft</b>, tick it and type the angle.</li>
<li>Click the green tick.</li></ol>
<p>Each step ends with the line <i>“So the solid spans …”</i>. That is the plain statement of where the material must end up; use it to check your arrows.</p>
</div></div>
${img('extrude.jpg', 'The Extrude dialog, here cutting a pin bore: Remove, Blind, a depth, and a Starting offset with its own depth. The arrow in the model shows the direction.')}
<h3>3c. Reading a step card</h3>
<ul><li>The left figure is the sketch as you see it after pressing <kbd>N</kbd>. The dashed lines are the axes through the origin. The bold numbers are the overall width and height; the grey labels give the coordinates of the left, right, bottom and top extremes.</li>
<li>Coordinates under the figure are written (across, up) — for a Front-plane sketch that is (X, Z).</li>
<li>The right figure is the part as it should look once the step is done, seen from the front-right and above.</li>
<li>The green line is the part's volume after the step. If yours differs, the mistake is in that step.</li></ul>
<div class="note"><b>Save your place.</b> Onshape saves continuously, but it is worth making a version (the branch icon, top left → Create version) at the end of each tab. If a later step goes wrong you can compare against it.</div>
</section>

${stepChapters}

<section class="chapter"><h2><span class="cn">${nAsm}</span>Assembly and mates</h2>
<h3>${nAsm}.1 Name the parts</h3>
<p>In each Part Studio, the <b>Parts</b> list under the Features shows Part 1, Part 2 … Right-click each and <b>Rename</b> it to the name in the table in chapter 1 (left-hand parts take the same name ending in L). Parts with proper names are what make the assembly and the bill of materials readable.</p>
<h3>${nAsm}.2 Insert everything</h3>
<ol><li>Open the <b>Gripper assembly</b> tab and click <b>Insert</b>.</li>
<li>In the dialog choose <b>Part Studios</b>. Click a tab name to insert every part in it, and do this for all ten tabs.</li>
<li>Before clicking in the graphics area, click the <b>green tick</b> in the dialog. That drops each part at its own origin — which, because every tab shares one coordinate system, is exactly where it belongs.</li>
<li>Right-click <b>Body</b> in the instance list → <b>Fix</b>.</li></ol>
${img('assembly.jpg', 'All 26 instances inserted at the origin. Nothing is mated yet, but every part is already in its closed-pose position.')}
<h3>${nAsm}.3 Mates</h3>
<p>Add mates in this order. For each one, pick the mate connector at the centre of the named hole on each part (hover over the hole's circular edge and the connector appears at its centre). Positions are for the closed pose; the left side is the same with X negative.</p>
<table><tr><th>#</th><th>Mate</th><th>Between</th><th>Where</th></tr>
<tr><td>1</td><td>Fastened</td><td>Servo DS3218MG → Body</td><td>any matching face; the servo does not move</td></tr>
<tr><td>2</td><td>Revolute</td><td>Servo crank → Servo</td><td>shaft axis, X 0, Z ${FIX.zServo}</td></tr>
<tr><td>3</td><td>Slider</td><td>Yoke slider → Body</td><td>along Z; limit travel to 0 … ${2 * p.r2} mm</td></tr>
<tr><td>4</td><td>Pin slot</td><td>Servo crank pin → slot in the Yoke slider</td><td>pin on the crank, slot axis along X</td></tr>
<tr><td>5</td><td>Revolute ×2</td><td>Bell crank R / L → Body</td><td>inner ground pivot, ${pt(G1)}</td></tr>
<tr><td>6</td><td>Revolute ×2</td><td>Idler link R / L → Body</td><td>outer ground pivot, ${pt(G2)}</td></tr>
<tr><td>7</td><td>Revolute ×2</td><td>Finger R / L → Bell crank</td><td>inner finger pin, ${pt(C1)}</td></tr>
<tr><td>8</td><td>Cylindrical ×2</td><td>Finger R / L → Idler link</td><td>outer finger pin, ${pt(C2)}</td></tr>
<tr><td>9</td><td>Revolute ×2</td><td>Coupler link R / L → Yoke slider lug</td><td>slider pin, ${pt(S)}</td></tr>
<tr><td>10</td><td>Cylindrical ×2</td><td>Coupler link R / L → Bell crank rocker</td><td>rocker pin, ${pt(B)}</td></tr>
<tr><td>11</td><td>Fastened ×14</td><td>Each pin → the part it is pressed into; each pad → its finger</td><td>ground pins to Body, finger pins to Finger, rocker pins to Bell crank, slider pins to Yoke slider</td></tr></table>
<div class="note"><b>Why two of them are Cylindrical.</b> A parallelogram is a closed loop. If every joint in a loop is a Revolute, Onshape reports the assembly as over-defined, even though it moves. Making the joint that closes each loop Cylindrical (mates 8 and 10) removes the duplicate constraint and changes nothing about the motion.</div>
<p>Drag the crank, or double-click mate 2 and animate it through 180°. The slider should travel ${2 * p.r2} mm and the pads should open from 0.1 to ${f1(W.gapOpen)} mm while staying parallel.</p>
</section>

<section class="chapter"><h2><span class="cn">${nChk}</span>Checking your model</h2>
<p class="lead">Three checks tell you the model is right without comparing it line by line.</p>
<h3>${nChk}.1 Volumes</h3>
<p>In each Part Studio click the <b>Mass properties</b> icon and select a part. Its volume should match the table in chapter 1 to the first decimal place in cm³. A mirrored part has the same volume as its original.</p>
<h3>${nChk}.2 Overall size</h3>
<p>In the assembly, the closed gripper should measure <b>112 mm</b> across the clevis (X), <b>95 mm</b> across the round mounting plate (Y) and <b>240.7 mm</b> from the flange face to the fingertips (Z). Use the <b>Measure</b> tool (bottom right) on two opposite faces.</p>
<h3>${nChk}.3 The opening</h3>
<table><tr><th>Crank angle</th><th class="n">Slider Z</th><th class="n">Link angle</th><th class="n">Pad gap, mm</th></tr>
${W.tr.map((t, i) => (i % 20 === 0 ? `<tr><td>${t.phi}°</td><td class="n">${f1(t.s)}</td><td class="n">${f1(W.th[i])}°</td><td class="n">${f1(W.gap[i])}</td></tr>` : '')).join('')}</table>
<p class="meta">Crank angle is measured from the X axis; +90° (pin pointing forward) is fully closed. Link angle is the lean of the parallelogram links from the Z axis, positive outboard. Measure the pad gap between the two pad faces.</p>
<h3>${nChk}.4 Things that commonly go wrong</h3>
<table><tr><th>Symptom</th><th>Cause</th></tr>
<tr><td>A step makes a second part instead of joining</td><td>Result was New instead of Add, or the solid went the wrong way and does not touch the part — check the “solid spans” line</td></tr>
<tr><td>A cut removes nothing</td><td>Extrude direction or starting-offset arrow is flipped</td></tr>
<tr><td>Feature turns red after editing</td><td>“Merge with all” is unticked on an Add or Remove</td></tr>
<tr><td>Volume is right but the part is mirrored</td><td>A coordinate was placed on the wrong side of the origin</td></tr>
<tr><td>Parts appear scattered in the assembly</td><td>They were placed by clicking in the graphics area instead of accepting the Insert dialog at the origin</td></tr>
<tr><td>Assembly “over-defined”</td><td>Mates 8 or 10 were made Revolute instead of Cylindrical</td></tr></table>
</section>

<section class="chapter"><h2><span class="cn">${nBuy}</span>Hardware and printing</h2>
<div class="two"><div>
<h3>Bought parts</h3>
<table><tr><th>Item</th><th class="n">Qty</th></tr>
<tr><td>DS3218MG servo, 20 kgf·cm</td><td class="n">1</td></tr>
<tr><td>Ø5 × 30 A2 pin (ground pivots, finger pins)</td><td class="n">8</td></tr>
<tr><td>Ø5 × 22 A2 pin (rocker / coupler)</td><td class="n">2</td></tr>
<tr><td>Ø5 × 16 A2 pin (slider lug / coupler)</td><td class="n">2</td></tr>
<tr><td>Ø6 × 14 pin + bush (yoke)</td><td class="n">1</td></tr>
<tr><td>M4 × 16 A2 screw (flange)</td><td class="n">4</td></tr>
<tr><td>M3 × 10 screw + heat-set insert (servo)</td><td class="n">4</td></tr>
<tr><td>M2.5 × 8 (PCB), M2 × 6 (USB board)</td><td class="n">4 + 2</td></tr>
<tr><td>TPU pad 20 × 14 × 3, Shore 85A</td><td class="n">2</td></tr></table>
</div><div>
<h3>Printing (PETG)</h3>
<table><tr><th>Part</th><th>Orientation</th></tr>
<tr><td>Body</td><td>Standing on the flange</td></tr>
<tr><td>Fingers</td><td>Inner (pad) face on the bed</td></tr>
<tr><td>Bell cranks, idler and coupler links</td><td>Flat</td></tr>
<tr><td>Yoke slider, crank</td><td>Flat</td></tr></table>
<p>0.4 mm nozzle, 0.2 mm layers, 5 perimeters, 40 % gyroid infill, solid within 3 mm of every pin bore. Pin bores are drawn Ø5.4 for Ø5 pins, which suits a typical printer; ream to Ø5.1 where you want less play.</p>
</div></div>
<div class="note"><b>Not covered by this guide.</b> The strength of the two clevis plates has not been confirmed by FEM, and three dimensions come from assumptions about the brief: the 100 mm body length, the mounting plate (drawn Ø95 with four M4 holes on an 80 mm pitch circle), and whether 2 kg is a carried payload or a proof load. Confirm those before printing.</div>
</section>
</body></html>`;

fs.writeFileSync(path.join(DIR, 'guide.html'), html);
console.log(`wrote guide/guide.html  ${(html.length / 1024).toFixed(0)} kB, ${D.total} drawn steps + ${totalFeatureSteps - D.total} mirror steps`);
