import { builders, startRecording } from './model.mjs';
startRecording();
const bbox = bp => {
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for (const c of bp.curves) for (const p of [c.firstPoint, c.lastPoint]) {
    const [x,y] = Array.isArray(p)?p:[p.x,p.y];
    x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);
  }
  return [x0,y0,x1,y1];
};
const inside = (a,b) => a[0]>=b[0]-1e-6 && a[1]>=b[1]-1e-6 && a[2]<=b[2]+1e-6 && a[3]<=b[3]+1e-6;
let multi=0, nested=0, total=0, types=new Set();
for (const [name, build] of Object.entries(builders)) {
  const ops = build().__ops ?? [];
  for (const o of ops) {
    for (const prof of (o.loft ? o.loft : [o.prof])) {
      total++;
      const bps = prof.innerShape.blueprints ?? [prof.innerShape];
      for (const bp of bps) for (const c of bp.curves) types.add(c.geomType);
      if (bps.length > 1) {
        multi++;
        const boxes = bps.map(bbox);
        const nest = boxes.some((a,i)=>boxes.some((b,j)=>i!==j && inside(a,b)));
        if (nest) { nested++; console.log(`NESTED  ${name} frame=${o.frame} a=${o.a} loops=${bps.length}`); }
        else console.log(`disjoint ${name} frame=${o.frame} a=${o.a} loops=${bps.length}`);
      }
    }
  }
}
console.log(`\nprofiles ${total}, multi-loop ${multi}, with nesting ${nested}, curve types ${[...types]}`);
