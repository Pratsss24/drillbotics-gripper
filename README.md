# Drillbotics Gripper — Rev D

A servo-driven, parallel-finger gripper for a Drillbotics rover arm, designed as **code**:
the mechanism is synthesised and checked in `calc/parallel_calc.js`, and the CAD in
`cad/model.mjs` imports that mechanism directly, so the calculation and the model cannot drift
apart. Output is STEP for Onshape, a FeatureScript, a Fusion 360 build script, a 3D viewer and
a printable build guide.

**Open it online:** [Onshape document](https://cad.onshape.com/documents/49d32e4634f6a0b2f4737246/w/8f9820c2fe8c9f9115d71c97/e/0420883e0c6fc366490fba4e) (view-only link, native feature tree, one Part Studio per part plus an assembly) · [SimScale FEM project](https://www.simscale.com/workbench/?pid=2995918268064406696) (public project "Drillbotics Gripper - static stress").

![Assembly](guide/img/assembly.jpg)

## Views

| | | |
|---|---|---|
| ![Closed, ISO](screenshots/cad/01_closed_iso.png) | ![Closed, front](screenshots/cad/02_closed_front.png) | ![Closed, side](screenshots/cad/03_closed_side.png) |
| Closed, ISO | Closed, front | Closed, side |
| ![Closed, rear](screenshots/cad/05_closed_rear.png) | ![Open, ISO](screenshots/cad/06_open_iso.png) | ![Open, front](screenshots/cad/07_open_front.png) |
| Closed, rear | Open, ISO | Open, front |
| ![Body, ISO](screenshots/cad/08_body_iso.png) | ![Body, rear](screenshots/cad/09_body_rear.png) | ![Section at X = 2 mm](screenshots/cad/10_section_x2mm.png) |
| Body alone, ISO | Body alone, rear | Section at X = 2 mm |

All ten views (plus top) are in [`screenshots/cad/`](screenshots/cad/), taken in the browser viewer (`preview/viewer.html`).

## What it does

| Metric | Value |
|---|---|
| Opening, pad to pad (measured on the solids) | **0.10 → 86.52 mm** |
| Jaw attitude | Parallel at every opening |
| Drive | DS3218MG servo → 9 mm crank → Scotch-yoke slider (18 mm stroke) → bell-crank + idler parallelogram |
| Servo torque, whole stroke | 8.6 kgf·cm, SF 2.32 |
| Design load | 2 kg at the fingertip (19.62 N), as friction grip and as transverse proof load |
| Lowest stress margin (PETG, 35 MPa allowable) | Hand calc: bell-crank rocker root, 9.00 MPa, SF 3.9. FEM: body rail-tie corner, 12.1 MPa, **SF 2.9** (at 2× shock load) |
| Mass | ~296 g printed, ~401 g total |
| Envelope, closed | 112 × 95 × 241 mm |

Full derivation, part list, load path and print settings: [`DESIGN_SPEC.md`](DESIGN_SPEC.md).

## Verification

- Pairwise interference of 14 parts + 12 pins, closed, open and at 10 poses through the stroke: clear
- Pad gap measured on the solids, not taken from the sketch
- FeatureScript op lists replayed against the real solids: all 14 match
- STEP import into Onshape: 26 bodies = 14 parts + 12 pins, each part one solid

## Onshape

The [Onshape document](https://cad.onshape.com/documents/49d32e4634f6a0b2f4737246/w/8f9820c2fe8c9f9115d71c97/e/0420883e0c6fc366490fba4e) holds the model as ordinary Sketch and Extrude features
(posted through the Onshape REST API from `onshape/native_build.json`), one Part Studio per kind
of part, plus a `Gripper assembly` tab with all 26 parts in the closed pose. Every studio was
checked against the replicad solids for volume and size. Details and limits: [`onshape/README.md`](onshape/README.md).

The Rev D.1 strut gussets are in the CAD, STEP files and build guide here. The Onshape Body tab
gets them from [`onshape/add_gussets_console.js`](onshape/add_gussets_console.js), pasted into
the browser console of the signed-in Body tab.

## FEM (SimScale)

Linear static FEA in [SimScale](https://www.simscale.com/workbench/?pid=2995918268064406696), PETG (E 2 GPa, ν 0.40), second-order tetrahedra, load
39.24 N (2 kg × 2 shock factor). Full set-up and discussion: [`FEM_SIMSCALE.md`](FEM_SIMSCALE.md).

| Part, load | FEM peak von Mises | Hand calc | SF on 35 MPa |
|---|---|---|---|
| Bell crank, 39.24 N at the finger bore | 8.63 MPa | 9.0 MPa | 4.1 |
| Finger, in-plane on the pad seat | 3.42 MPa | 4.9 MPa | 10.2 |
| Finger, sideways on the pad seat | 2.80 MPa | 4.2 MPa | 12.5 |
| Body Rev D, 39.24 N sideways at the fingertip | 14.5 MPa | ≤ 17.7 MPa | 2.4 |
| **Body Rev D.1 (strut gussets)**, same load | **12.1 MPa** | ≤ 17.7 MPa | **2.9** |

The bell crank FEM lands within 4 % of the hand calc. The body peak sits at a re-entrant corner where
the slider rails meet the strut ties; adding 45° gussets there took it from 14.5 to 12.1 MPa.

![Body von Mises after gussets](fem/simscale/study3b_body_gusseted_vonmises.png)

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
| `onshape/`, `fusion/` | Onshape native build list, FeatureScript, gusset update script; Fusion 360 Python build |
| `fem/simscale/` | SimScale von Mises contour plots for every study |
| `guide/` | Printable build guide (PDF) |
| `screenshots/cad/` | Rendered views of the assembly, open and closed, and the body alone |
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
- FEM is linear and isotropic: it does not model the weaker layer bonding of a print, which the
  hand calcs cover with a 70 % knock-down.
- No printed prototype has been tested yet.

— Prathamesh Bedre
