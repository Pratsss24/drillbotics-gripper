# Preview — looking at the design

Three ways to see the gripper, in increasing order of how much CAD you need installed.

## 1. The web viewer (nothing to install)

Published at the artifact link in the conversation. Orbit, toggle any part off, switch
between the closed and open jaw, and drag the section slider to cut through the body and
check wall thickness and how the servo sits inside.

To run it locally instead:

```bash
node cad/preview.mjs
```

```bash
node preview/serve.mjs
```

Then open http://localhost:4173. It has to be served rather than opened as a file, because
the page fetches `gripper.json` with a relative URL.

Regenerate `gripper.json` with `node cad/preview.mjs` after any change to the model.

## 2. Onshape (what the team uses)

Import `../cad/step/assembly.step` into a document — Onshape reads STEP natively and the
compound arrives as separate bodies, already positioned. For a feature tree instead of dumb
solids, see `../onshape/README.md`.

## 3. A desktop CAD package

Any of these open the STEPs in `../cad/step/`:

| Tool | Notes |
|---|---|
| **FreeCAD** | Free, offline, reads STEP properly. The honest choice if you want to measure things |
| **Fusion 360** | Free for personal/student use. Best if you intend to carry on modelling |
| **Autodesk online viewer** | No install, but it is an upload — think before posting competition work to it |

## What to look at first

The two things worth checking with your own eyes, because they are what the numbers claim
and a picture confirms:

- **Switch to the open pose.** The fingers should swing apart without anything touching.
  That is the full-stroke interference sweep, visually.
- **Drag the section slider to about X = 0.** You should see the servo sitting in the bay,
  the mechanism stack above it, and 3 mm walls — the packaging that drove the whole layout.
