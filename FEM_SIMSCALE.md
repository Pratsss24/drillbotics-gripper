# FEM in SimScale — Rev D (parallel fingers)

Basic static stress check of the three parts most likely to fail, in SimScale's free
browser solver. Each study has a hand-calculated target from `calc/parallel_calc.js`; if
SimScale disagrees by more than about 25 %, suspect the set-up before the hand calc.

**Why FEM and not CFD.** The gripper works in still air: there is no flow worth solving, so
a CFD run would only produce near-zero numbers. The question that matters is whether the
printed PETG parts survive 2 kg at the fingertip, and that is a structural (FEM) question.

**SimScale Community plan.** Free, but every project on it is **public**. Name the project
plainly and keep nothing confidential in it.

---

## Common set-up

### Files (all in `cad/step/`, closed pose, millimetres)

| Study | File | Part |
|---|---|---|
| 1 | `bellR.step` | Bell crank R |
| 2 | `fingerR.step` | Finger R |
| 3 | `body.step` | Body |

### Material — create "PETG (printed)" once and reuse it

| Property | Value |
|---|---|
| Young's modulus | **2.0 GPa** |
| Poisson's ratio | 0.40 |
| Density | 1270 kg/m³ |
| Allowable stress for every SF | **35 MPa** (≈ 70 % of 50 MPa bulk, for layer bonding) |

Linear elastic is right for a short grip. Creep under a sustained hold is not modelled; say
so in the write-up.

### Load

2 kg × 9.81 = 19.62 N, × 2.0 shock factor = **39.24 N** on the structure.

### Simulation type and mesh

- New simulation → **Static** (linear).
- Mesh: **Standard**, fineness **7**, first order **off** (second order elements).
- Add a **Region refinement** of 0.6 mm on the face named in each study.
- Results to read: **Von Mises stress** (max) and **Displacement** (max).

---

## Study 1 — Bell crank (lowest hand-calc safety factor)

The bell crank carries the whole jaw moment from the finger back to the coupler link.

- **Fixed support**: the Ø5.4 bore at the **ground pivot** (the R8 hub, at X 23, Z 112).
- **Fixed support**: the Ø5.4 bore at the **rocker pin** (the short arm's end, X 41.98, Z 97.31) — the coupler link holds it.
- **Force**: **39.24 N** on the Ø5.4 bore at the **finger end** (X 9, Z 184.66), direction **−X** (the grip reaction pushing the finger outward).
- **Refinement**: the fillet where the rocker arm leaves the hub.

**Hand-calc target:** von Mises ≈ **9.0 MPa** at the rocker-arm root → **SF ≈ 3.9**.

Expect SimScale to read higher at the fillet (stress concentration the beam formula ignores).

## Study 2 — Finger, two load directions

- **Fixed support**: both Ø5.4 carrier-pin bores (inner and outer).
- **Refinement**: the R8 flare where the blade leaves the block.

| Case | Force on the pad seat face (20 × 14 mm, inner face of the blade) | Target max von Mises | Target SF |
|---|---|---|---|
| 2a in-plane (grip) | **39.24 N**, direction −X | ≈ **4.9 MPa** at the blade root | ≈ 7.1 |
| 2b out-of-plane (sample twisting) | **39.24 N**, direction +Y | ≈ **4.2 MPa** at the blade root | ≈ 8.3 |

Add each case as its own simulation in the same project (duplicate, change the force).

## Study 3 — Body clevis plates (the one the hand calc cannot settle)

The two 6 mm clevis plates carry all four ground pivots. Treated as unbraced cantilevers they
come out at 17.7 MPa (SF 2.0), but they are tied into a box by the spine, posts and struts,
so the real figure is lower and only FEM gives it.

- **Fixed support**: the four **Ø8 counterbore floors** on the back of the round plate (where the M4 screw heads sit). Not the whole plate face — that would hide the bending this study is for.
- **Remote force**: **39.24 N**, direction **+Y**, applied at the fingertip point **(0, 0, 240.7)**, scoped to the **four Ø5.4 pivot bores** in the clevis. This reproduces the 5.05 N·m out-of-plane moment without modelling the links and fingers.
- **Refinement**: where the lower clevis plate meets the bay walls (Z ≈ 80–104), and the flange-to-body gusset.

**Hand-calc bound:** ≤ **17.7 MPa** (unbraced). Report the FEM peak and where it sits.

---

## What to report

One table — part, load case, FEM max stress, hand-calc target, allowable, SF — plus one
contour plot per study with the peak marked, and the assumptions above stated plainly.

---

## Results — run 2026-12-24 in SimScale (Community plan, public project "Drillbotics Gripper - static stress")

Linear static, second-order tetrahedra, PETG E 2 GPa / ν 0.40, load 39.24 N (2 kg × 2 shock).

| Study | Part, load | FEM peak von Mises | Where | Hand calc | SF on 35 MPa |
|---|---|---|---|---|---|
| 1 | Bell crank, 39.24 N at the finger-end bore | **8.63 MPa** | Link-to-rocker junction at the ground hub | 9.0 MPa | **4.1** |
| 2a | Finger, 39.24 N in-plane on the pad seat | **3.42 MPa** | Edge of the front-cheek pin bore (blade ≈ 2–2.4 MPa) | 4.9 MPa | **10.2** |
| 2b | Finger, 39.24 N sideways on the pad seat, all 4 pin bores held | **2.80 MPa** | Blade root, at the flare | 4.2 MPa | **12.5** |
| 3 | Body Rev D, 39.24 N sideways at the fingertip (0, 0, 240.7), carried by the 8 clevis pivot bores, held at the 4 counterbores | 14.5 MPa | Sharp inside corners where the slider rails meet the strut/tie blocks; clevis plates themselves < 3 MPa | ≤ 17.7 MPa (unbraced bound) | 2.4 |
| 3b | Body Rev D.1 (strut gussets added), same load and supports | **12.1 MPa** | Still a rail-tie corner, now at the gusset toe; clevis plates < 3 MPa | ≤ 17.7 MPa | **2.9** |

Contour plots in `fem/simscale/`: `study1_bellcrank_vonmises.jpg`, `study2a_finger_inplane_vonmises.jpg`,
`study2b_finger_sideways_vonmises.jpg`, `study3_body_vonmises.jpg`, `study3_body_vonmises_front.jpg`,
`study3b_body_gusseted_vonmises.png`, `study3b_body_gusseted_vonmises_front.jpg`.

**Study 1 agrees with the hand calc to 4 %**, which is the cross-check that matters: the beam model
of the rocker root was right, and the bell crank is the lowest-margin printed part.

**Study 2.** The first sideways run held only the front cheek and read 21.2 MPa at the support edge;
that was a boundary-condition artefact (one cheek bent like a cantilever, and a fixed bore edge is a
stress singularity). With all four bores held the peak moves to the blade root, where the hand calc
puts it, at 2.8 MPa. The finger is not the critical part. The one-cheek plot is kept as
`study2b_finger_sideways_onecheek.jpg` for the record.

**Study 3.** The remote force is a deformable (RBE3) coupling from a point at the fingertip to the
eight Ø5.4 bores, so the plates see the full 5.05 N·m out-of-plane moment without modelling the
links and fingers. The body is held at the four Ø8 counterbore floors only, as the bolt heads hold it.

**Study 3 result.** The clevis plates are lightly loaded (blue, under about 3 MPa): tying them into a
box with the spine, posts and struts worked, and the 17.7 MPa unbraced hand-calc bound was far too
pessimistic for the plates. The load now goes round the frame, and the peak, 14.5 MPa (SF 2.4), sits
at the sharp re-entrant corners where the struts and rail ties meet the slider rails. Those corners
have no fillet in the CAD, so the peak is a stress concentration that will rise with mesh refinement;
a 1–2 mm fillet there is the obvious fix if the margin needs to grow. Body mesh: 233,578 nodes, second
order, 16 min / 0.52 core hours.

**Study 3b — after adding gussets (Rev D.1).** The CAD got 45° gussets at the strut joints: 4 mm where
the upper plate meets the struts, 3 mm at both strut ends, and a 1 mm chamfer where the rail ties in
(+0.3 cm³ on the body). Same mesh settings, same load and supports, faces re-picked on the new geometry
(fixed: 4 counterbore floors, 1.43e-4 m²; load: 8 pivot bores, 8.36e-4 m²). The peak fell from
14.5 to **12.1 MPa**, so SF on 35 MPa rose from 2.4 to **2.9**. The hot spot is still at a rail-tie corner,
now at the toe of the gusset: it is still a re-entrant corner, just a gentler one, so this value
will also creep up a little with mesh refinement. Run: 17 min / 0.56 core hours (Community run 6 of 10).

## Repeat runs — 2026-12-26

Bell crank, finger (sideways, all 4 bores held) and body Rev D.1 were run a second time with
unchanged geometry, mesh settings, loads and supports, to check the results are repeatable.

| Study | First run | Repeat run | Repeat run time |
|---|---|---|---|
| Bell crank | 8.63 MPa | **8.631 MPa** | ~1 min |
| Finger, sideways | 2.80 MPa | **2.80 MPa** | 1 min, 0.02 core h |
| Body Rev D.1 | 12.1 MPa | **12.09 MPa** | 19 min, 0.63 core h |

All three reproduce to the displayed precision, so the numbers above do not depend on the run.
Plots: `rerun_2026-12-26_bellcrank.png`, `rerun_2026-12-26_finger_sideways.png`,
`rerun_2026-12-26_body_D1.png`. These used Community-plan runs 7–9 of 10; one is left, after which
SimScale no longer shows numerical results in the post-processor.

## Summary

| Part | FEM peak | SF on 35 MPa | Verdict |
|---|---|---|---|
| Bell crank | 8.63 MPa | 4.1 | OK — lowest-margin moving part; FEM within 4 % of hand calc |
| Finger, in-plane | 3.42 MPa | 10.2 | OK |
| Finger, sideways | 2.80 MPa | 12.5 | OK |
| Body (Rev D.1, gusseted) | 12.1 MPa | 2.9 | OK, lowest overall; peak at a rail-tie corner (was 14.5 MPa / SF 2.4 before gussets) |

Every printed part stays below the 35 MPa printed-PETG allowable at 2 kg with a ×2 shock factor.
Not covered: creep under a sustained hold, fatigue, and pin/bore contact (pins were modelled as
bonded bore surfaces).
