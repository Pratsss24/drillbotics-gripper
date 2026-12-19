// Takes the closed-pose meshes out of ../../preview/gripper.json for the page.
// Run after `node cad/preview.mjs`:  node inkworks/verify/export_mesh.mjs
import fs from 'fs';
const j = JSON.parse(fs.readFileSync(new URL('../../preview/gripper.json', import.meta.url)));
const out = {};
for (const [k, p] of Object.entries(j.poses.closed)) out[k] = { v: p.v, t: p.t, n: p.n };
const f = new URL('../data/gripper_mesh.json', import.meta.url);
fs.writeFileSync(f, JSON.stringify(out));
console.log('wrote', Object.keys(out).length, 'parts,', (fs.statSync(f).size / 1e6).toFixed(2), 'MB');
