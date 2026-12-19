# Drillbotics Gripper — Rev D

A servo-driven, parallel-finger gripper for a Drillbotics rover arm, designed as **code**:
the mechanism is synthesised and checked in `calc/parallel_calc.js`, and the CAD in
`cad/model.mjs` imports that mechanism directly, so the calculation and the model cannot drift
apart. Output is STEP for Onshape, a FeatureScript, a Fusion 360 build script, a 3D viewer and
a printable build guide.

![Assembly](guide/img/assembly.jpg)

## What it does

| Metric | Value |
|---|---|
| Opening, pad to pad (measured on the solids) | **0.10 → 86.52 mm** |
| Jaw attitude | Parallel at every opening |
| Drive | DS3218MG servo → 9 mm crank → Scotch-yoke slider (18 mm stroke) → bell-crank + idler parallelogram |
| Servo torque, whole stroke | 8.6 kgf·cm, SF 2.32 |
| Design load | 2 kg at the fingertip (19.62 N), as friction grip and as transverse proof load |
| Lowest stress margin (PETG, 35 MPa allowable) | Bell-crank rocker root, 9.00 MPa, **SF 3.9** |
| Mass | ~296 g printed, ~401 g total |
| Envelope, closed | 112 × 95 × 241 mm |

Full derivation, part list, load path and print settings: [`DESIGN_SPEC.md`](DESIGN_SPEC.md).

## Verification

- Pairwise interference of 14 parts + 12 pins, closed, open and at 10 poses through the stroke: clear
- Pad gap measured on the solids, not taken from the sketch
- FeatureScript op lists replayed against the real solids: all 14 match
- STEP import into Onshape: 26 bodies = 14 parts + 12 pins, each part one solid

## Reproducing

```bash
npm install
node calc/parallel_calc.js            # locked design + load path
node calc/parallel_calc.js --search   # re-run the linkage synthesis
node cad/model.mjs                    # closed pose -> cad/step/
node cad/model.mjs --all              # full-stroke interference sweep (~3 min)
node cad/onshape.mjs                  # -> onshape/gripper.fs
node cad/preview.mjs                  # -> preview/gripper.json, open preview/viewer.html
```

## Layout

| Folder | Contents |
|---|---|
| `calc/` | Linkage synthesis, torque and stress hand calcs, verification report |
| `cad/` | Parametric model (replicad / OpenCascade), STEP export, Onshape and Fusion exporters |
| `onshape/`, `fusion/` | FeatureScript and Fusion 360 Python build |
| `guide/` | Printable build guide (PDF) |
| `preview/`, `inkworks/` | Browser 3D viewer and an interactive "how it works" page |
| `revC/` | The previous two-jaw revision, kept whole |

## Reference

The parallelogram layout follows the `arm1.0` reference gripper (a 2021 SolidWorks rover-arm
design), whose dimensions were read out of its files and are documented in
[`REFERENCE_ARM1.md`](REFERENCE_ARM1.md). Its CAD files are not included here. Rev D replaces
its lead screw with a servo and Scotch yoke and re-synthesises the bell-crank for an 86 mm
opening off an 18 mm stroke.

## What this does not do yet

- `cad/drawing.mjs`, `cad/fusion.mjs` and `FEM_PROCEDURE.md` still describe Rev C and stop with
  an error until they are updated to Rev D.
- Stresses are hand calcs with a 70 % inter-layer knock-down; FEM confirmation is still to be
  run on Rev D.
- No printed prototype has been tested yet.

— Prathamesh Bedre
