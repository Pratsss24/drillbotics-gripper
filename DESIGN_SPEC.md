# Drillbotics Gripper — Design Specification

**Rev D · 2026-11-13 · Prathamesh Bedre**

Rev D replaces the two swinging jaws of Rev C with **two parallel fingers on a parallelogram
linkage**, the layout of the arm1.0 reference gripper (`REFERENCE_ARM1.md`). The body, flange,
PCB bay, USB port, servo, crank and Scotch-yoke slider are unchanged from Rev C, which is kept
whole in `revC/`.

Every number here is produced by `calc/parallel_calc.js` and realised in `cad/model.mjs`,
which imports the mechanism from the calc directly, so the two cannot drift apart.

---

## 1. The brief, and how Rev D reads it

| Your note | Taken to mean | Confidence |
|---|---|---|
| `125 mm body` / `can change body to up to 80-100 mm` | Housing length, flange face → front bridge. Built at **100 mm**. ★ | medium |
| `8 mm flange`, `4 mounting holes`, circular base | **Round Ø95 × 8 mounting plate**, 4× M4 at 45° on an **80 mm pitch circle**. ★ | low on diameter and pitch |
| `Leave a place for cables` | Ø16 gland in the flange + internal slot | high |
| `Place to put usb` | USB-C breakout through the side wall | high |
| `40. 40 and 30 mm for pcb` | 40 × 40 board, 30 mm clearance — **25.7 mm under the servo shelf**, see §6 | medium |
| `Servo motor on cad` | DS3218MG modelled as a part | high |
| "like fingers, or padded tips like a gauge" | **Slender parallel fingers, TPU-padded tips**, jaws parallel at every opening | high |
| "access some switches" | 5 mm rounded nose on each finger | high |
| "collect samples" | 20 × 14 mm TPU pads + a 90° vee for round stock | high |
| "carry a load on tip up to 2 kg" | 19.62 N at the fingertip, as a friction grip **and** as a transverse proof load. ★ | medium |
| `Petg material`, `Fem calculations` | FDM PETG, hand calcs here, FEM to confirm | high |

★ = still an assumption. These change geometry, so confirm them before submitting.

---

## 2. Concept

```
 servo DS3218MG     Scotch-yoke slider      bell-crank + idler        finger
  ┌─────────┐      ┌────────────────┐     G1 ●━━━━━━━━━━━━━● C1 ┌──────────────╮
  │ ○ shaft ├─pin──┤ slot   lug ±18 ├─link─● B                  │ vee   [ pad ] ) nose
  └─────────┘      └────────────────┘     G2 ●━━━━━━━━━━━━━● C2 └──────────────╯
   ±90° crank       translates 18 mm       two equal 74 mm links     translates, never rotates
```

| Reference part (arm1.0) | Rev D part | What changed |
|---|---|---|
| Lead screw + nut crosshead | Servo crank + Scotch-yoke slider | The brief says servo; a 180° servo cannot turn a screw |
| `link 2` drive link | Coupler link, 29 mm | — |
| `link 1` bell-crank, 40/30 mm at 120.5° | Bell-crank, 74/24 mm at 138.6° | Re-synthesised for an 86 mm opening off an 18 mm stroke |
| `link 4` idler | Idler link, 74 mm | — |
| `holder` two-plate clevis | Two-plate clevis, closed into a box | 6 mm plates + spine, posts and struts, for PETG |
| `gripper` jaw: R25 face + saw teeth | Finger: flat face, vee, TPU pad, nose | Teeth would crack glass and chew samples |

---

## 3. Coordinates

Origin at the **centre of the flange's outer face**. **+Z** forward toward the fingers,
**+X** the opening direction, **+Y** along the servo shaft. Link angles are measured from +Z
toward the outboard side.

---

## 4. Mechanism

| Parameter | Value |
|---|---|
| Ground pivots, inner / outer | (±23, 112) / (±43, 112) |
| Parallelogram links (bell-crank and idler) | **74 mm**, 20 mm pitch |
| Bell-crank rocker | 24 mm, **138.646°** from the link — do not round |
| Coupler link | 29 mm |
| Slider pins | X ±18, z 63 → 81 (18 mm stroke) |
| Crank radius | 9 mm (unchanged) |
| Servo shaft | z 72, on the centreline (unchanged) |

### 4.1 Performance

| Metric | Value |
|---|---|
| Opening, **pad to pad**, measured on the solids | **0.10 → 86.52 mm** |
| Jaw attitude | Parallel at every opening |
| Link swing | 34.2° (−10.9° → +23.3°) |
| Fingertip retraction on opening | 4.7 mm |
| Minimum transmission angle | 43.5° (> 40° healthy) |
| Servo torque required, whole stroke | **8.6 kgf·cm** → DS3218MG, SF 2.32 |
| Envelope, closed | 112 (X) × 95 (Y) × 241 (Z) mm |
| Envelope, open | 158 (X) × 95 (Y) × 236 (Z) mm |
| Printed mass / total | ~296 g / **~401 g** |

It is longer, wider and heavier than Rev C (184 mm, 236 g). That is the price of parallel
jaws from a short-stroke slider: the links must be long to sweep 43 mm each without swinging
far, and two links per side need a wider clevis.

### 4.2 Construction points, right side (XZ, mm) — mirror in X for the left

| Point | Closed (crank +90°) | Open (crank −90°) |
|---|---|---|
| Slider pin | (18.00, 81.00) | (18.00, 63.00) |
| Rocker pin B | (41.98, 97.31) | (30.46, 89.19) |
| Inner carrier pin C1 | (9.00, 184.66) | (52.21, 179.99) |
| Outer carrier pin C2 | (29.00, 184.66) | (72.21, 179.99) |
| Fingertip | z 240.7 | z 236.0 |

### 4.3 Opening vs servo angle

| Crank φ | Slider z | Link angle | Pad gap | µ |
|---|---|---|---|---|
| −90° | 63.0 | 23.3° | **86.5 mm** | 44° |
| −50° | 65.1 | 17.4° | 72.3 | 55° |
| −10° | 70.4 | 6.0° | 43.5 | 76° |
| +30° | 76.5 | −4.3° | 17.1 | 85° |
| +70° | 80.5 | −10.1° | 2.1 | 73° |
| +90° | 81.0 | −10.9° | **0.1 mm** | 72° |

Both ends of travel are dead centres of the yoke, so the servo needs near-zero torque there.
That only helps with **empty jaws**: an object stops the pads before the closed dead centre, and
the servo must then supply the grip torque for as long as it holds.

| Object width | Crank φ | Servo torque to hold 2 kg | SF on 20 kgf·cm |
|---|---|---|---|
| 60 mm | −32° | 8.4 kgf·cm | 2.4 |
| 50 mm | −19° | **8.6 kgf·cm** (peak) | 2.3 |
| 40 mm | −5° | 8.4 kgf·cm | 2.4 |
| 20 mm | +25° | 6.6 kgf·cm | 3.0 |
| 10 mm | +45° | 4.9 kgf·cm | 4.1 |
| empty | +90° | ~0 | – |

Same basis as §7: µ 0.5, 19.6 N per jaw, no shock factor, linkage friction ignored. The grip is
not self-locking, so it can be lost if servo power is. Allow for continuous holding current in
the power budget, and test a long hold for servo heating.

---

## 5. Y-layer stack

| Y range | Occupant |
|---|---|
| −25 → 15.5 | Servo body |
| −17 → −11 | **Lower clevis plate**, lower finger cheek |
| −10.5 → 5.5 | **Bell-cranks and idler links**, 16 mm |
| −9.5 → 4.5 | Finger blades and pads, 14 mm |
| 5.5 → 10.5 | Coupler links |
| 6 → 12 | **Upper clevis plate**, upper finger cheek |
| 11 → 19.5 | Struts, upper plate → rail ties |
| 11 → 20 | Slider lugs |
| 16.5 → 20 | Crank |
| 20 → 26 | Slider plate |
| 19 → 27 | Slider rails |

The upper plate starts at z 104 because the rocker pin and coupler sweep to z 102.8 just
behind it, in the layer below. That clearance is a synthesis constraint, not luck.

---

## 6. Parts

**Body (1, PETG)** — Rev C body with the pivot forks replaced by a clevis: lower plate
(roots along the bay walls from z 80), upper plate (z 104–120), both ±56 wide with R6 front
corners and four Ø5.4 pivot bores. A ±9 spine, two outer posts and two struts tie the plates
into a closed box.

The rear servo-tab shelf was rebuilt: it now spans the full section (z 42.75–51.75, Y 0–5) and
carries its two insert holes. In Rev C it was only as wide as the bay, which left it attached
to nothing — a loose body that Onshape exposed on import. The cost is PCB headroom: components
in a 5 mm strip along Y 0–5 get 25.7 mm instead of 30.

**Bell-crank (2, mirrored)** — 12 × 16 mm link, R8 ground hub, R7 carrier end, with an
11 × 16 mm rocker arm to an R5.5 boss. R3 / R4 fillets at every hub notch.

**Idler link (2, mirrored)** — 12 × 16 mm, plain R6 ground end. An R8 hub there would foul
the rocker arm, which passes 12.2 mm from the outer pivot at full close.

**Finger (2, mirrored)** — two 6 mm cheeks straddling the links (double shear on both carrier
pins), a full-height block ahead of the link ends, then a 14 mm blade tapering 12 → 10 → 5 mm:

- **nose**: 5 mm wide, R2 — switches and levers
- **pad seat**: 20 × 14 mm, 2 mm deep, for a 3 mm TPU pad standing 1 mm proud — samples, glass
- **vee**: 90°, 4 mm deep, bare PETG behind the pad — bolts and rods
- 7 mm 45° gussets from the block onto the blade, top and bottom; R8 on the flare

**TPU pad (2)** — 20 × 14 × 3 mm, Shore 85A.

**Coupler link (2)**, **slider**, **crank**, **servo** — as Rev C, coupler now 29 mm.

### Hardware

| Item | Qty |
|---|---|
| Ø5 × 30 A2 pin (4 ground pivots, 4 carrier pins) | 8 |
| Ø5 × 22 A2 pin (rocker / coupler) | 2 |
| Ø5 × 16 A2 pin (slider lug / coupler) | 2 |
| Ø6 × 14 pin + bush (yoke) | 1 |
| M4 × 16 A2 (flange) | 4 |
| M3 × 10 + heat-set insert (servo) | 4 |
| M2.5 × 8 (PCB), M2 × 6 (USB) | 4 + 2 |

---

## 7. Load path

2 kg, µ 0.5 on the pads → 19.6 N per jaw. Structure at 19.62 N × 2.0 shock. Allowable
35 MPa (70 % of bulk PETG, for inter-layer weakness).

| Item | Stress | SF |
|---|---|---|
| **Bell-crank rocker root, in-plane** *(lowest)* | 9.00 MPa | **3.9** |
| Finger blade root, in-plane | 4.91 MPa | 7.1 |
| Links, out-of-plane (two share it) | 4.93 MPa | 7.1 |
| Finger neck behind the pad seat | 4.38 MPa | 8.0 |
| Finger blade root, out-of-plane | 4.20 MPa | 8.3 |
| Clevis plate bearing at a pin | 3.66 MPa | 9.6 |
| Coupler, direct / buckling | 3.51 MPa | 10.0 / 13.9 |
| Flange bolt (9.44 N·m at 241 mm) | 19.0 MPa | 34 |

**Checked by FEM (SimScale, 2026-12-24, see `FEM_SIMSCALE.md`):** bell crank 8.63 MPa (SF 4.1), finger 3.4 / 2.8 MPa, body 14.5 MPa (SF 2.4) at unfilleted rail/strut corners, then **12.1 MPa (SF 2.9) after adding strut gussets (Rev D.1)**; clevis plates under 3 MPa. Previously **not settled by hand:** the clevis plates. Treated as unbraced 6 mm cantilevers they come
out at 17.7 MPa, SF 2.0 — but they are tied into a box, so that is a lower bound and the real
figure needs FEM. `FEM_PROCEDURE.md` is still written for Rev C and has not been redone.

**Free play:** the links are 16 mm tall on Ø5 pins in Ø5.4 bores. That clearance lets a loaded
fingertip sag roughly 2–3 mm before anything bends. Ream the eight link bores to Ø5.1 if the
tip needs to be stiff; `cad/coupon.mjs` prints the bore ladder to pick the size.

---

## 8. Verification

| Check | Result |
|---|---|
| Pairwise interference, 14 parts + 12 pins, closed and open | clear |
| Same at 10 poses through the stroke (`--all`) | clear |
| Pad gap measured on the solids | 0.10 → 86.52 mm |
| FeatureScript op lists replayed against the real solids | all 14 match |
| Bodies after STEP import into Onshape | 26 = 14 parts + 12 pins, each part one solid |
| Fillets requested vs achieved | all achieved, none `NONE` |

---

## 9. Print orientation

| Part | Orientation | Why |
|---|---|---|
| Body | Standing on the flange | Clevis plates and spine become vertical walls; no bridging |
| Finger | Inner face on the bed | The cheek slot opens upward, and both bending directions run along the layers |
| Bell-crank, idler, coupler | Flat | Bending carried within layers |
| Slider | Flat | Yoke slot walls print cleanly |

0.4 mm nozzle, 0.2 mm layer, 5 perimeters, 40 % gyroid, 100 % within 3 mm of every pin bore.

---

## 10. Reproducing

```bash
node calc/parallel_calc.js            # locked design + load path
node calc/parallel_calc.js --search   # re-run the synthesis
node cad/model.mjs                    # closed pose -> cad/step/
node cad/model.mjs --open             # open pose
node cad/model.mjs --all              # full-stroke interference sweep (~3 min)
node cad/onshape.mjs                  # -> onshape/gripper.fs
node cad/preview.mjs                  # -> preview/gripper.json for the viewer
```

**Not yet carried over to Rev D:** `cad/drawing.mjs`, `cad/fusion.mjs` and `FEM_PROCEDURE.md`
still describe the Rev C jaw levers. The first two will stop with an error until they are
updated.

---

## 11. Why these numbers and not shorter links

The synthesis rejects any linkage where the rocker pin comes inboard of X 24 (it would hit
the servo), passes under the upper plate, or drops below a 40° transmission angle. With an
18 mm slider stroke those three leave only long links: nothing under 70 mm survives. Raising
the upper plate above the coupler layer would allow 60 mm links, at the cost of pins 26 mm
long between supports and a split-height idler hub. Rev D takes the simpler stack.
