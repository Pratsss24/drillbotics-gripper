# CAD — parametric model and STEP output

`model.mjs` builds the whole gripper from the mechanism values locked in
`../calc/gripper_calc.js` and writes STEP solids to `step/`. It uses
[replicad](https://replicad.xyz) (OpenCascade compiled to WASM), so it runs on Node with no
CAD install.

```bash
node cad/model.mjs            # closed pose  -> step/*.step
node cad/model.mjs --open     # open pose    -> step/*_open.step
node cad/model.mjs --all      # interference sweep over the full stroke, exports nothing
node cad/coupon.mjs           # fit-test coupons -> step/coupon_*.step
node cad/onshape.mjs          # Onshape FeatureScript -> ../onshape/gripper.fs
node cad/preview.mjs          # meshes for the web viewer -> ../preview/gripper.json
node cad/drawing.mjs          # A3 general assembly -> ../drawing/assembly.svg
node cad/fusion.mjs           # Fusion script -> ../fusion/GripperBuild.py
```

`model.mjs` can also be imported rather than run: it exports the part builders and a
recorder, which is how `onshape.mjs` and `fusion.mjs` get the construction history without describing the
geometry a second time. Importing it builds and writes nothing.

## What comes out

| File | Part |
|---|---|
| `body.step` | Flange, wide section, mechanism bay, front bridge, slider rails, two-plate clevis — one printed part |
| `bellL.step` / `bellR.step` | Bell-cranks: inner parallelogram link + rocker arm |
| `idlerL.step` / `idlerR.step` | Idler links (outer parallelogram link) |
| `fingerL.step` / `fingerR.step` | Fingers: forked carrier + blade with pad seat, vee and nose |
| `padL.step` / `padR.step` | TPU pads - **not** PETG |
| `pins.step` | All 12 steel pins as one compound - bought, not printed |
| `linkL.step` / `linkR.step` | Coupler links |
| `slider.step` | Scotch-yoke slider with coupler lugs |
| `crank.step` | Servo crank with the yoke pin |
| `servo.step` | DS3218MG envelope mock-up — **not** a printed part |
| `assembly.step` | All of the above as one compound, positioned |

`_open` variants are the same parts at the other end of travel. Import either assembly into
Fusion to see the mechanism at that pose.

## Importing into Fusion 360

`Insert → Insert Derive` or `File → Open` on `assembly.step`. The compound arrives as
separate bodies in one component, already positioned — no mating needed to inspect it.

To carry on designing from it, import the **individual** part STEPs instead, so each is its
own component and you can add joints. The levers rotate about their pivot bores; the slider
translates along Z.

A STEP is dumb geometry: there is no feature tree and no parameters. Two ways to work:

1. **Rebuild natively** in Fusion from `../DESIGN_SPEC.md` §4.2 construction points, using
   the STEP as a reference body to check against. Better if you will keep iterating or need
   a parametric model to show.
2. **Edit the STEP directly** with Fusion's direct-modelling tools. Faster if the design is
   settled and you only need drawings and renders.

For an interview submission, (1) is usually the better story — a parametric tree shows your
intent, a STEP only shows the result.

## Verification built into the script

Every run prints each part's bounding box and volume, then intersects **every pair of parts**
and reports any overlap above 1 mm³ with the location of the offending solid. `--all`
repeats that at ten poses across the stroke.

This is not decoration. It found five real clashes and, more usefully, a measurement error:
the original gap formula compared finger *axis* endpoints rather than gripping faces, which
let the two 12 mm blades overlap by 12 mm at full close while still reporting "gap 0". See
`../DESIGN_SPEC.md` §11.

Current state: **clear through the whole stroke**, with `slider`/`crank` the only expected
contact (the yoke pin rides in its slot).

## Simplifications to be aware of

These are deliberate, and all of them are things to finish in Fusion:

- **Fillets are in the model**, including the R6 finger-root fillet. The script asks for the
  largest radius that fits and prints what it achieved on every run — read that block before
  the FEM. `NONE` means a corner is still sharp and wants your attention. Two junctions get
  a lofted 45° gusset instead of a fillet, because replicad's edge finder matches straight
  edges only and both are line-and-arc loops: see `../DESIGN_SPEC.md` §11.
- **The servo is an envelope**, correct in overall size, tab pitch and shaft position, but
  not a detailed model. Replace it with the vendor STEP if you can get one.
- **Pins are not modelled** as separate parts, only their bores.
- **The DS3218 output shaft is drawn on the servo's centreline.** On the real part it is
  offset from the body centre; check the datasheet and shift `zServo` if it matters for your
  unit.
- **Print tolerance is applied, but not measured on your machine.** Bores are Ø5.4 for Ø5
  pins and the yoke slot is a 0.2 mm running fit on the Ø6 crank pin — both reasonable for a
  typical FDM machine, neither measured on yours. Run `coupon.mjs` first; see below.

## Fit-test coupons

```bash
node cad/coupon.mjs
```

Two small plates, ~32 g of PETG and well under an hour of print time, that settle the three
fits in the gripper before you commit a 146 g set of parts:

| Coupon | Ladder | Stands in for |
|---|---|---|
| `coupon_bores` | Ø5.2 → 5.6 through 10 mm | Pivot and rocker pin bores in the jaw lever hub |
| `coupon_bores` | Ø1.9 → 2.2 through 5 mm | M2 self-tapped PCB standoffs |
| `coupon_slots` | 6.2 → 6.6 mm wide | Scotch-yoke slot in the slider |

Each ladder **brackets** what the model draws, so you are answering "which drawn size gives
the fit I want" rather than "is the drawn size right". That is the only form of the question
a printer can answer: FDM holes and pockets come out 0.2–0.4 mm undersize, and by how much
depends on the machine, nozzle, filament and speed.

The thicknesses are not arbitrary — each row is as deep as the feature it represents, because
hole quality depends on depth as much as width. Print **flat on the bed** in the same
material and profile as the real parts; both coupons put the test axis where the real part
has it, so a coupon printed on its side tells you nothing.

Features run small to large, and the cut bar beside each one grows with it, so a coupon on
the bench stays readable without this file. The clipped corner marks the small end. The
script verifies that every bar lands fully on material and that the bars strictly increase,
and refuses to call the layout good otherwise — the first version of this file had bars 4
and 5 overhanging the step, which cut cleanly, looked right, and came out the same length.

`cad/coupon.mjs` prints what to look for in each ladder and which constant in `model.mjs`
to update once you have a winner.

## The assembly drawing

`cad/drawing.mjs` writes `drawing/assembly.svg`: an A3 general assembly at 1:2
with front, side, top and isometric views, a bill of materials, a design-data
block and notes.

Nothing on it is drawn or typed by hand. The views are projections of the real
solids, so they cannot disagree with the model; the dimensions are read from
the same constants the model is built from, so they cannot drift; and the jaw
opening and swing are *measured* off the solids at render time, by slicing the
finger blades and reading the inner face. The rows that come from the stress
and kinematics work are marked as such, because a drawing cites an analysis
rather than repeating one.

Two things about replicad bit hard enough to be worth writing down:

- `boundingBox.bounds` is y-up, but `toSVGPaths()` has already flipped the path
  data into SVG's y-down convention. Using the bounds to place the flipped
  paths puts every view out by its own height.
- A projected view's vertical axis is built as `xAxis x dir`, which runs
  opposite to the model axis for the orthographic cameras but *with* it for the
  isometric one. The script does not assume either way: it projects a probe
  part whose position it knows and reads the direction off the result.

The script self-checks that the dimension mapping and the view transform agree
(the flange must land on the top edge of the front view and the fingertips on
the bottom edge) and exits non-zero if they do not.
