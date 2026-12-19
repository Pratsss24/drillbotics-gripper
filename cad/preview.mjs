// =====================================================================
//  Drillbotics gripper - mesh export for the web viewer
// =====================================================================
//  Writes preview/gripper.json: triangles and edge lines for every part, in
//  both poses, for the three.js viewer. Edges are included because a shaded
//  blob tells you very little about a machined part - the edges are what let
//  you see a wall thickness or a fillet.
//
//  Run:  node cad/preview.mjs
// =====================================================================

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { builders, setPose, PARAMS } from './model.mjs';

const OUT = fileURLToPath(new URL('../preview/', import.meta.url));
fs.mkdirSync(OUT, { recursive: true });

const TOL = { tolerance: 0.06, angularTolerance: 0.25 };
const q = (n, d = 1000) => Math.round(n * d) / d;

function meshPart(shape) {
  const m = shape.mesh(TOL);
  const out = {
    v: m.vertices.map(n => q(n)),
    t: m.triangles,
    n: (m.normals ?? []).map(n => q(n, 100)),
  };
  // Edges come back as a flat point buffer plus groups, where the points in a
  // group form a POLYLINE. Pairing consecutive points off the flat buffer would
  // draw every edge as a dashed line, so the segments are expanded here.
  const e = shape.meshEdges(TOL);
  const pts = e.lines, groups = e.edgeGroups ?? [];
  const nPts = pts.length / 3;
  const maxEnd = groups.reduce((a, g) => Math.max(a, g.start + g.count), 0);
  if (maxEnd > nPts)
    throw new Error(`edge groups index ${maxEnd} past ${nPts} points - group units are not point indices`);
  const seg = [];
  for (const g of groups)
    for (let i = g.start; i < g.start + g.count - 1; i++)
      seg.push(
        q(pts[i * 3]), q(pts[i * 3 + 1]), q(pts[i * 3 + 2]),
        q(pts[(i + 1) * 3]), q(pts[(i + 1) * 3 + 1]), q(pts[(i + 1) * 3 + 2]));
  out.e = seg;
  return out;
}

const poses = { closed: PARAMS.MECH.closed, open: PARAMS.MECH.open };
const data = { meta: {}, poses: {} };

for (const [poseName, pose] of Object.entries(poses)) {
  setPose(pose);
  const parts = {};
  for (const [name, build] of Object.entries(builders)) parts[name] = meshPart(build());
  data.poses[poseName] = parts;
  console.log(`${poseName.padEnd(7)} ${Object.keys(parts).length} parts, ` +
    `${Object.values(parts).reduce((a, p) => a + p.t.length / 3, 0)} triangles`);
}

data.meta = {
  generated: new Date().toISOString().slice(0, 10),
  note: 'Closed and open poses of the verified model. The servo is an envelope mock-up.',
  printed: Object.keys(builders).filter(n => n !== 'servo'),
};

const file = path.join(OUT, 'gripper.json');
fs.writeFileSync(file, JSON.stringify(data));
console.log(`\nwrote ${file}  ${(fs.statSync(file).size / 1024 / 1024).toFixed(2)} MB`);
