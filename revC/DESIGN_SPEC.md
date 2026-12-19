# Drillbotics Gripper — Design Specification

**Rev C · 2026-11-09 · Prathamesh Bedre**

Model: Fusion 360 · FEM: ANSYS Workbench 2025 R1 · both already installed.

Every number here is produced by `calc/gripper_calc.js` and realised in `cad/model.mjs`.
Re-run either to regenerate. See §11 for what changed across revisions and why.

---

## 1. Interpretation of the brief

Your notes were shorthand. These are the readings I designed to; **confirm the starred ones
before submitting**, because they change geometry rather than detail.

| Your note | Taken to mean | Confidence |
|---|---|---|
| `125 mm body` / `can change body to up to 80-100 mm` | Housing length, flange face → front plate. Built at **100 mm**. ★ | medium |
| `8 mm flange` | Rear mounting flange thickness = 8 mm | high |
| `4 mounting holes` | 4× on the flange. Pitch not given → **56 mm square, M4**. ★ | low |
| `Leave a place for cables` | Ø16 grommeted gland in the flange + internal routing slot | high |
| `Place to put usb` | USB-C breakout through the body side wall | high |
| `40. 40 and 30 mm for pcb` | PCB envelope **40 × 40 mm board, 30 mm component clearance** | medium |
| `Servo motor on cad` | A real servo modelled as a part, not a block | high |
| `Fingers can be upto you` | Finger form is my decision | high |
| `Bolts rocks / glass of water / samples / switches and levers` | 0–85 mm face-to-face range, pads + V-groove + chisel tip | high |
| `Petg material` | FDM PETG for all printed parts | high |
| `2kg load at tip of fingers` | 2 kg payload at the fingertip = 19.62 N. ★ | medium |
| `Fem calculations on gripper` | FEM on the loaded parts, hand calcs to validate | high |

**One question worth an email:** is the 2 kg a *payload to carry* (grip force and friction
govern) or a *proof load at the tip* (structure only)? I sized for both. If it is only the
proof load, the servo drops a size.

---

## 2. Concept

**Single-servo symmetric claw: Scotch yoke → central slider → two coupler links → two jaw levers.**

```
 servo DS3218MG        slider (Scotch yoke)          jaw levers
  ┌─────────┐      ┌────────────────────┐          ╱ pivot (±17, 104)
  │ ○ shaft ├─pin──┤  transverse slot   ├──link──●─────────────── finger 80 mm
  │         │ in   │  lugs at X ±18     ├──link──●───────────────
  └─────────┘ slot └────────────────────┘          ╲
   ±90° crank        translates 18 mm            swings 31.1°
```

### Why this, and not the obvious alternatives

Four mechanisms were sized and three were rejected on numbers, not taste:

| Option | Why rejected |
|---|---|
| **Sector gears** coupling the jaws | Module 1.5, 10 mm face: Lewis bending **33.9 MPa against a 35 MPa allowable, SF 1.0.** Printed PETG teeth are the weakest possible load path. |
| **Slider-crank** (crank + con-rod + slider) | The slider lands one con-rod length ahead of the servo. Inside a 100 mm housing the synthesis returned **zero** feasible designs. |
| **Two crank pins 180° apart**, one per jaw | Looks symmetric, isn't: the mirror of one pin is not the other, so the jaws desynchronise through the stroke. |
| **Rack and pinion** parallel jaws | True parallel jaws, but printed teeth again, and needs more width than the bay allows. |

The Scotch yoke wins on three counts: the slider sits **in** the servo shaft plane so it
costs no axial length; symmetry is structural rather than dependent on gear backlash; and it
has a **dead centre at each end of travel**, so the closed pose sits at a toggle where grip
force peaks and the servo holds it at near-zero torque.

---

## 3. Coordinate system

Origin at the **centre of the flange's outer (mounting) face**.

- **+Z** forward along the gripper axis, toward the fingers
- **+X** the jaw opening direction
- **+Y** along the servo output shaft

---

## 4. Verified mechanism parameters

| Parameter | Symbol | Value |
|---|---|---|
| Jaw pivot | — | (±17, z 104) mm |
| Finger length, pivot → tip | `Lf` | 80 mm |
| Finger offset on the lever | `fOff` | **230.332°** from the rocker arm |
| Crank radius (yoke pin) | `r2` | 9 mm |
| Coupler link, centre to centre | `r3` | 22 mm |
| Jaw rocker, pivot → coupler pin | `r4` | 24 mm |
| Servo shaft | — | z 72 mm, on the centreline |
| Slider pin offset | `xSlider` | ±18 mm |
| Slider travel | — | z 63.0 → 81.0 (stroke 18 mm = 2·r2) |
| Linkage branch | — | −1 |

`fOff` is **not** a round number and must not be rounded — at 230° the fingers overlap.
Enter 230.332°, or let the lever sketch be driven by the closed-pose tip point in §4.2.

### 4.1 Performance

| Metric | Value |
|---|---|
| Fingertip gap, **face to face** | **0.1 → 85.1 mm** |
| Jaw lever swing | 31.1° (−148.2° → −117.1°) |
| Servo travel | 180°, one standard half-turn |
| Minimum transmission angle | **53.9°** (> 40° healthy) |
| Servo torque required | **7.7 kgf·cm** |
| Printed mass | ~146 g |
| Gripper total | **~236 g** |
| Envelope, closed | 86 (X) × 70 (Y) × 184 (Z) mm |
| Envelope, open | 103 (X) × 70 (Y) × 180 (Z) mm |

### 4.2 Construction points, left jaw (XZ plane, mm)

Key these in. The link length checks to 22.00 mm in both poses — that is your proof the
sketch is right.

| Point | Closed (φ = +90°) | Open (φ = −90°) |
|---|---|---|
| Jaw pivot | (−17.00, 104.00) | (−17.00, 104.00) |
| Rocker pin **B** | (−37.40, 91.35) | (−27.93, 82.63) |
| Slider pin | (−18.00, 81.00) | (−18.00, 63.00) |
| Finger axis endpoint | (−6.05, 183.25) | (−48.56, 177.51) |
| Finger axis angle | 82.1° | 113.2° |
| Link length check | 21.99 ✓ | 22.00 ✓ |
| **Face-to-face gap** | **0.10 mm** | **85.11 mm** |

Mirror in X for the right jaw.

### 4.3 Gap vs servo angle — use for CAD poses and servo trim

| Crank φ | Slider z | Jaw angle | Face gap | µ |
|---|---|---|---|---|
| −90° | 63.0 | −117.1° | **85.1 mm** (open) | 54° |
| −50° | 65.1 | −122.2° | 71.9 | 65° |
| −10° | 70.4 | −132.5° | 43.7 | 86° |
| +30° | 76.5 | −142.1° | 17.1 | 73° |
| +70° | 80.5 | −147.5° | 2.0 | 61° |
| +90° | 81.0 | −148.2° | **0.1 mm** (closed) | 60° |

---

## 5. Servo selection

Required **7.7 kgf·cm** at the worst point of the loaded stroke.

| Candidate | Stall torque | SF | Verdict |
|---|---|---|---|
| MG996R | 11 kgf·cm @ 6.0 V | 1.43 | Too tight — stall ≠ continuous torque |
| **DS3218MG** | **20 kgf·cm @ 6.8 V** | **2.59** | **Selected** |
| DS3235SG | 35 kgf·cm @ 6.8 V | 4.52 | Overkill, heavier, more current |

**DS3218MG**: 40 × 20 × 40.5 mm, metal gears, ~60 g, tab holes 49.5 mm apart and 10 mm
across. Modelled as a real part — the panel will check that its body, tabs and horn clear
the housing. Its standard 180° travel maps exactly onto the full jaw stroke, so no gearing
and no firmware travel-scaling beyond end-stop calibration.

---

## 6. Y-layer stack — read this before modelling

This design is packaging-limited, not strength-limited. The servo is 40.5 mm tall in Y and
the mechanism needs another 23 mm, inside a 56 mm section. **Every collision was resolved by
this layer table**, so build to it:

| Y range | Occupant |
|---|---|
| −25 → 15.5 | Servo body (shaft on top) |
| 5.2 → 7.2 | Servo mounting tabs, resting on the bay top face at Y = 5 |
| −4.5 → 5.5 | **Jaw levers**, 10 mm |
| 5.5 → 10.5 | **Coupler links**, 5 mm |
| 11 → 20 | Slider coupler lugs |
| 16.5 → 20 | Servo crank |
| 20 → 26 | **Slider plate**, 6 mm |
| 19 → 27 | Slider guide rails |

### The one architectural decision that matters

The coupler links sweep **outboard** — from the slider pins at X ±18 out to the rocker pins
at X ±28…37. So the mechanism bay is deliberately **narrow (32 mm) and open on its +Y face
above Y = 5**: the links pass *over* its walls instead of through them. No side slots, and
nothing weakens the housing where the overhung moment is highest.

The inboard-pin alternative looks more compact and is a trap: the links then cross the
centreline at a height inside the servo's 40.5 mm body and collide with it, and no Y
ordering fixes that. The synthesis now rejects it (`inboard` constraint).

---

## 7. Part breakdown

### Part 1 — body + flange (1 off, PETG)

**Flange**, z = 0…8: 70 × 70 mm, 8 mm thick, corners R6. 4× Ø4.3 for M4 on a **56 × 56
square**, counterbored Ø8 × 3 from the rear. Central **Ø16 cable gland** at (0, 0).

**Wide section**, z = 8…48: 56 × 56 mm, 3 mm walls → 50 × 50 internal, corners R4/R2.
- PCB web at z = 10…12, four Ø6 × 5 standoffs on a 34 × 34 pattern, Ø2.1 for M2.5
- Board seats at z = 17, clear to **z = 47 (30 mm)**
- 8 × 6 mm cable slot through the web, on the −Y side
- **USB-C** in the +X wall at z = 30: through-opening 10 (Z) × 5 (Y); outer recess 14 × 8 × 1.5 deep; 2× Ø1.8 board screws 12 mm apart

**Mechanism bay**, z = 48…94: **32 mm wide** (X ±16), 3 mm walls, Y −28 → **+5 only** — a
U-channel open on top. Servo tab insert holes (Ø4.0) at X ±5, z = 47.25 and 96.75. Rear tab
shelf at Y 3…5. Local wall extensions at X 13…16, z 88…94 rising to Y 12, to root the upper
pivot prongs.

**Front bridge**, z = 94…100: **16 mm wide** (X ±8) — deliberately narrow so it clears the
lever hubs, which sweep inboard to X ±9. Carries the servo's front tab.

**Slider rails**: two, X ±24.5…±27.5, Y 19…27, z 48…100, tied to the wide section at the
rear and to the bridge at the front. The slider is guided between them.

**Pivot arms**, z = 94…112: two double-shear forks at (±17, 104). Prongs at Y −11…−5 and
Y +6…+12, arm 12 mm wide, Ø5.4 bore.

**Flange-to-body gusset**: a 45° skirt around the base of the 56 mm section, z = 8…12,
footprint 64 mm tapering to 56 mm. This is the junction FEM Study 3 exists to check — an
8 mm flange meeting a 3 mm wall under a 7.2 N·m overhung moment — and the gusset is the fix
the procedure names, built in rather than held in reserve. The four M4 holes are bored
through it, so the bolts still pass; the heads stay in their counterbores on the mounting
face.

### Part 2 — jaw lever / finger (2 off, mirrored, PETG)
- Ø16 hub, Ø5.4 bore, 10 mm thick in Y
- Rocker arm 24 mm from the pivot, 11 mm wide, Ø5.4 pin bore
- Finger blade 80 mm from the pivot at 230.332° from the rocker arm, **18 mm deep at the root tapering to 12 mm at the tip**
- Fingertip, covering all four grip tasks:
  - 28 × 10 mm pad face recessed 2 mm for a 3 mm TPU pad (Shore 85A) → *glass of water, samples*
  - 90° V-groove, 9 mm, along the pad centre → *bolts, drill rod, cylinders*
  - 2 mm chisel edge at the extreme tip → *switches and levers*
- **R6 fillet** where the blade breaks out of the hub — the highest-stress region in the
  gripper, and the riser FEM Studies 1 and 2 exist to find. **Modelled**, not left to Fusion
- **R4 fillet** at the rocker-arm root, which carries the same jaw moment back into the pivot
- R2 at the pin boss and the blade corners, for print quality rather than strength

### Part 3 — coupler link (2 off, PETG)
22 mm between centres, 10 × 5 mm section, Ø5.4 both ends, R5 ends.

### Part 4 — slider (1 off, PETG)
48 (X) × 24 (Z) × 6 (Y) plate. **Yoke slot**: along X, **6.2 mm wide in Z** (close fit on
the Ø6 crank pin), **24 mm long**. Two coupler lugs at X ±18 hanging to Y 11, Ø5.4 bores.
0.5 mm clearance each side against the rails. Each lug root gets a 45° gusset into the plate
underside, **1 mm and no more**: the lug already reaches X 23 and the rail inner faces are at
24.5, so the rails set this dimension, not the geometry.

### Hardware
| Item | Qty |
|---|---|
| Ø5 × 24 A2 shoulder pin (jaw pivots) | 2 |
| Ø5 × 20 A2 pin (link / lug and link / rocker) | 4 |
| Ø6 × 14 pin + bush (yoke) | 1 |
| M4 × 16 A2 (flange) | 4 |
| M3 × 10 + heat-set insert (servo) | 4 |
| M2.5 × 8 (PCB) | 4 |
| M2 × 6 (USB board) | 2 |
| TPU pad 28 × 10 × 3 mm, Shore 85A | 2 |

---

## 8. Verified load path

Design load: **2 kg**, µ = 0.5 on the pads → **19.6 N per jaw**. Structure at **19.62 N × 2.0 shock**.

| Item | Load | Stress | Allowable | SF |
|---|---|---|---|---|
| **Finger root, out-of-plane** *(worst)* | 39.2 N at 80 mm | 7.27 MPa | 35 MPa | **4.8** |
| Finger root, in-plane | 39.2 N at 80 mm | 4.84 MPa | 35 MPa | 7.2 |
| Coupler link, direct | 151 N | 3.02 MPa | 35 MPa | 11.6 |
| Pivot boss, PETG bearing | 156 N | 2.60 MPa | 35 MPa | 13.4 |
| Coupler link, buckling | 151 N | Pcr 4248 N | — | 28.1 |
| Pivot pin, double shear | 156 N | 4.0 MPa | 200 MPa | 50 |
| Flange bolt, worst in tension | 129 N | 14.7 MPa | 640 MPa | 44 |

Fingertip deflection: **0.57 mm** in-plane, 1.29 mm out-of-plane. Jaw moment 1570 N·mm.
Flange overhung moment **7.2 N·m** (39 N at 184 mm reach).

**Allowable = 35 MPa**, ~70 % of 50 MPa bulk PETG yield, for inter-layer weakness. State
this in your submission — treating printed PETG as isotropic at 50 MPa is the commonest
mistake in this kind of work.

**Lowest printed SF is 4.8**, at the finger root loaded out of plane — a rock twisting
sideways in the jaw. That is the number ANSYS must confirm.

---

## 9. Print orientation — load-bearing, not a detail

| Part | Orientation | Why |
|---|---|---|
| Jaw lever / finger | **Flat on the bed**, long axis in the bed plane, 10 mm Y as build height | Layers run parallel to the bending plane, so bending is carried *within* layers instead of peeling them apart |
| Body | Standing on the flange | Walls print as continuous perimeters; flange gets solid layers |
| Coupler link | Flat | Axial load in-plane |
| Slider | Flat | Yoke slot walls print cleanly |

0.4 mm nozzle, 0.2 mm layer, **5 perimeters**, 40 % gyroid, **100 % solid within 3 mm of
every pin boss**. PETG 240 °C / 80 °C bed.

---

## 10. Length variants

Axial budget at 100 mm:

```
0──8────10──12───────────47──48────────────92──94────100
 flange   web    PCB bay 30     servo bay      bridge
```

**125 mm** (your first note): lengthen the PCB bay. Nothing else moves.

**80 mm**: stand the PCB in the YZ plane against a side wall — a 40 × 40 board fits the
50 × 50 internal section vertically and frees the 30 mm the bay now takes axially. Then
re-run `node calc/gripper_calc.js --search` with `BODY_L = 80`, since the servo and slider
positions must be re-synthesised.

---

## 11. What changed, and why

### Rev C — fillets and print fits

Nothing in the mechanism moved. Three things were added, and one was corrected:

- **Fillets are now in the model**, not deferred to Fusion. The R6 finger root the brief asks
  for does fit, which was not obvious: there is only ~3.7 mm of root flank between the hub
  circle and the blade's root corner, and the fillet only closes because it runs out along
  the hub *arc* instead. The model asks OpenCascade for the largest radius that fits and
  prints what it got on every run, so a radius that silently fails shows up as `NONE`
  rather than as a quietly sharp corner.
- **Two junctions get 45° gussets instead of fillets.** replicad's edge finder matches
  straight edges only ("this will work only in lines"), and both the flange-to-body junction
  and the slider lug roots are closed loops of lines *and* arcs, so no edge selection can
  reach them. A lofted gusset is the same fix in load-path terms and cannot fail silently.
- **Pin bores went Ø5.2 → Ø5.4.** Ø5.2 suits a reamed hole; FDM prints holes 0.2–0.4 mm
  undersize, so Ø5.2 as-printed is a press fit on a Ø5 pin, not a pivot. Ream to Ø5.1 if you
  want the tight fit back.
- **Printed mass 139 g → 146 g**, total 229 g → 236 g, from the added material. Servo margin
  is unaffected: the gussets are on the body and slider, not on the jaw moment arm.

The full-stroke interference sweep is still clear at all ten poses with the larger parts.

### Rev B — two measurement errors

Rev A was arithmetically self-consistent and still wrong in two ways that only building the
CAD exposed. Both are worth knowing about:

1. **The gap was measured between finger *axis* endpoints, not gripping faces.** With a
   12 mm deep blade, each face sits 6 mm inboard of its axis, so the stated opening was
   12 mm too generous and the two blades overlapped by 12 mm at full close. The CAD
   interference check caught it as a 1612 mm³ lever-on-lever clash. `gapOf()` now subtracts
   the blade depth, and the synthesis was re-run against the true face-to-face dimension.
2. **The mass estimate was out by more than 2×** — 64 g claimed against **139 g** actual.
   The envelope formula ignored how much material the solid 8 mm flange and the front
   structure carry. Mass now comes from the CAD solid volume.

Two further constraints were added after the CAD rejected earlier geometry: fingers must
point forward (the cosine-only gap formula happily accepted fingers pointing *backward*
into the body), and the rocker pins must stay outboard (§6).

Rev A's mechanism choice, servo selection and the rejection of printed gears all stand.

---

## 12. Reproducing everything

```bash
node calc/gripper_calc.js
```
Evaluates the locked design and prints every number in this document.

```bash
node calc/gripper_calc.js --search
```
Re-runs the two-stage synthesis (~4 min): coarse grid at 25 crank samples, then refinement
at 181 samples around the 30 lowest-torque hits. **2490 parameter sets** pass:

- face-to-face gap ≥ 85 mm open, ≤ 6 mm closed, blades never overlapping
- fingers pointing forward throughout
- rocker pins outboard (24–46 mm) so the links clear the bay walls
- transmission angle ≥ 40°
- servo torque ≤ 13 kgf·cm (SF ≥ 1.5 on a 20 kgf·cm servo)
- servo and full slider travel inside the 100 mm housing

The locked set is the lowest-torque member with the best transmission angle.

```bash
node cad/model.mjs            # closed pose -> cad/step/
node cad/model.mjs --open     # open pose
node cad/model.mjs --all      # interference sweep over the whole stroke
```
