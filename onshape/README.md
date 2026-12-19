# Onshape

`gripper.fs` is a generated Feature Studio that builds the gripper as a native Onshape
feature tree — real sketches, extrudes and booleans you can open, measure and edit.

```bash
node cad/onshape.mjs      # regenerate from cad/model.mjs
```

## Getting it in

1. New document → **Feature Studio** tab.
2. Paste the whole of `gripper.fs` in, replacing the stub. **Commit**.
3. In a **Part Studio**, open the custom-features menu (the ✚ at the right of the toolbar)
   and insert the features you want.

Add them **one at a time**. Each part is an independent feature, so if something fails you
know exactly which part and which operation, instead of staring at a thousand-line file.
Start with `Gripper linkL` — 3 operations, the simplest part in the set. If that comes out
as a 5 mm plate with two holes, the plane conventions and the sketch transcription are both
right, and the rest is very likely to follow.

## What this is, and is not

It **is** geometry you can trust. The sketch curves are transcribed from the profiles the
replicad model actually built, fillets included, rather than described a second time here.
Every part is also rebuilt from its own recorded operation list and checked against the real
part's volume before anything is written — all fourteen match to within 1e-6, which is what
says the operation lists are complete, correctly ordered and right about add-versus-subtract.

It is **not** parametric. Sketch coordinates are resolved numbers, not expressions. The
parametric model stays in `calc/` and `cad/`: change a parameter there, re-run, re-import.
Treat `gripper.fs` as a build artifact, not as something to edit in place — an edit here is
lost the next time it is regenerated.

**I could not compile it.** I have no Onshape access, so unlike the replicad model — which is
checked against itself on every run — the FeatureScript *syntax* is unverified. The geometry
is verified; the API calls are not.

## If a feature fails to build

Three places are worth checking first, because they are where a generated file is most
likely to be wrong against your version of the standard library:

| Symptom | Look at |
|---|---|
| Parse error on an arc | `skArc` argument names — this file uses `start` / `mid` / `end` |
| Parse error on a plane | `plane(origin, normal, xDirection)` argument order |
| Loft fails (body, slider) | `opLoft` expects `profileSubqueries` |

All three are one-line fixes in `cad/onshape.mjs`, not in the generated file — fix the
emitter and regenerate, or the next run overwrites your repair.

The `FeatureScript 2600;` version header and the matching `import` version may also need
nudging to whatever your document is on.

## Coordinate conventions

Same as `../DESIGN_SPEC.md`: origin at the centre of the flange's outer mounting face, **+Z**
forward along the gripper axis, **+X** the jaw opening direction, **+Y** the servo shaft.

Two sketch planes are used. Profiles in the global XY plane extrude along +Z. Profiles whose
axes are (global X, global Z) are sketched on a plane whose normal is **−Y**, not +Y — that
is deliberate, so the plane's own y-axis comes out as +Z. With a +Y normal every such part
builds mirrored in Z, which still looks plausible on screen and is a miserable thing to
find later.

## The quicker route

If you only need geometry in Onshape and not a feature tree, import `../cad/step/*.step`
directly — Onshape reads STEP natively. `assembly.step` arrives as separate bodies already
positioned. That path has no FeatureScript risk at all, and it is the sensible fallback if
the Feature Studio fights you.

## Native build (Rev D, 2026-11-14)

The Onshape document **Drillbotics Gripper** holds the model as ordinary Sketch and Extrude
features, one Part Studio per kind of part, plus a `Gripper assembly` tab with all 26 named
parts inserted in the closed pose.

```bash
node cad/onshape_native.mjs      # -> onshape/native_build.json
```

`native_build.json` lists every sketch entity and extrude, with the volume and bounding box
of the real solid for each part. The features were posted to Onshape through its REST API
from a signed-in browser tab, and every studio was checked against those numbers afterwards:
all ten match in volume and size.

Three things about the result:

- **Sketches are not dimensioned or constrained.** The curves sit at the right coordinates,
  but they show as under-defined (blue). Dimension the ones you intend to change.
- **Sketches sit on the three default planes** with a start offset on the extrude, rather
  than on offset planes or part faces.
- **The assembly has no mates.** The parts are at the right positions and nothing ties them
  there. Fix the body and add revolute mates at the pins to make it move.

The gussets on the flange and the slider lugs are drafted extrudes (45 deg), which give the
same solid as the lofts in `cad/model.mjs`.
