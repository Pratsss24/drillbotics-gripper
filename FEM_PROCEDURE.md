# FEM Procedure — ANSYS Workbench 2025 R1

Four studies. Each has a hand-calculated target from `calc/gripper_calc.js`; if ANSYS
disagrees with the target by more than roughly 25 %, the model is wrong, not the hand calc.
That cross-check is the part a panel actually wants to see.

ANSYS **Student** is node-limited (128k nodes / elements). Every study below is a single
small part, so the limit is not a constraint — but mesh the part alone, never the whole
assembly, or you will hit it.

---

## PETG material card

Create it once under *Engineering Data → Click here to add a new material*:

| Property | Value |
|---|---|
| Density | 1270 kg/m³ |
| Young's modulus | **2.0 GPa** |
| Poisson's ratio | 0.40 |
| Tensile yield strength | 50 MPa (bulk) |
| **Design allowable** | **35 MPa** — use this for every SF |

PETG is isotropic in the card but anisotropic in reality. Printed parts reach roughly 70 %
of bulk strength across layer boundaries, which is where the 35 MPa comes from. Say so in
the report — treating printed PETG as fully isotropic at 50 MPa is the single most common
mistake in this kind of submission, and stating the knockdown shows you know it.

Non-linear note: PETG yields in a ductile way and creeps under sustained load. Linear
static elastic analysis is correct for a short-duration grip, which is the duty cycle here.
If the gripper has to hold 2 kg for minutes at a time, say in the report that creep was not
modelled and would need a viscoelastic study.

---

## Study 1 — Finger, in-plane load (the grip direction)

The normal working case.

- **Geometry**: the jaw lever / finger part alone, imported as STEP
- **Fixed support**: the Ø5.4 pivot bore cylindrical face, and the Ø5.4 coupler pin bore
  - *Do not* fix the whole hub face. Fixing both bores reproduces how the part is actually held: pin at the pivot, pin at the rocker.
- **Geometry**: `cad/step/leverL.step` imports directly — it is a single solid in the closed pose
- **Load**: **39.24 N** (= 2 kg × 9.81 × 2.0 shock) on the fingertip pad face, directed along −X (the closing direction)
- **Mesh**: tetrahedral, 2 mm element size globally, **0.6 mm sphere of influence at the finger root fillet**, 3 refinement layers
- **Solve**: Static Structural, large deflection OFF

**Targets:** max von Mises **≈ 4.84 MPa** at the root fillet, tip deflection **≈ 0.57 mm**.

The hand calc is a prismatic cantilever and ignores the fillet, so expect ANSYS to read
15–40 % higher at the fillet from stress concentration. That is the result worth reporting:
*the stress riser is the fillet, and SF is still above 6.*

---

## Study 2 — Finger, out-of-plane load (governing case)

A rock or sample twisting sideways in the jaw. This is the worst case and the number to
headline.

Identical to Study 1 except:

- **Load**: 39.24 N on the fingertip pad face, directed along **+Y** (out of the plane of motion)

**Targets:** max von Mises **≈ 7.27 MPa**, tip deflection **≈ 1.29 mm**, SF ≈ 4.8.

Add a **torsional** sub-case if you have time: 39.24 N applied at the outer edge of the pad
rather than its centre, which adds a prying moment the beam formula misses entirely. That
is the kind of case only FEM catches, and it is a good thing to be able to point at.

---

## Study 3 — Body and flange, overhung moment

- **Geometry**: body + flange part alone
- **Fixed support**: the four M4 counterbore faces on the rear of the flange — *not* the whole flange face. Fixing the entire face hides exactly the bending this study exists to find.
- **Load**: remote force **39.24 N** at the fingertip location, 184 mm from the flange face, transferred to the two pivot fork bores via a *Remote Point* scoped to both bores
  - This reproduces the real 7.2 N·m overhung moment without modelling the fingers
- **Mesh**: 2.5 mm global, 1 mm refinement at the flange-to-body junction and at the pivot bosses

**Target:** peak stress at the flange-to-body junction. The hand calc does not cover this
section, so **ANSYS is the authority here** — this is the one study where FEM is doing real
work rather than confirming arithmetic. Expect the highest stress in the whole gripper at
the inside corner where the 8 mm flange meets the 3 mm wall, or where the 56 mm wide
section steps down to the 32 mm mechanism bay at z = 48.

The junction already carries a **4 mm 45° gusset** (z = 8…12), so this study is checking a
fix, not discovering the need for one. If it still comes out above 35 MPa, grow the gusset
rather than thickening the walls, and show both runs — a before-and-after on the same mesh
is the most convincing single plot in a submission like this.

Worth doing even if the first run passes: re-solve with the gusset suppressed, to put a
number on what it bought. That is a two-minute job in Fusion's direct-model tools and it
turns a design decision into a measured one.

---

## Study 4 — Coupler link, buckling

The link is in **compression** at 151 N, so it is a stability problem, not a strength one.

- **Geometry**: the coupler link alone
- **Static Structural** first: fix one Ø5.4 bore, apply 151 N compression along the link axis at the other
- Then attach **Eigenvalue Buckling** downstream of that solution
- **Mesh**: 1 mm, it is a tiny part

**Target:** load multiplier **≈ 28** (Pcr ≈ 4248 N against 151 N applied). The link is
massively overbuilt for buckling; the point of running it is to show you checked the
stability mode rather than only the direct stress.

Euler assumes perfect pin ends and a perfectly straight strut. A printed link is neither,
so note in the report that a real part will buckle lower, and that the pin-hole bosses act
as partial rotational restraint in the other direction. SF 7.7 has plenty of margin for
both.

---

## What to put in the submission

1. **One table**: part, load case, FEM max stress, hand-calc target, allowable, SF
2. **Four contour plots**, each with the mesh visible at the critical region
3. **A mesh convergence check on Study 2 only** — solve at 3 mm, 2 mm, 1.5 mm and 1 mm root
   refinement and plot peak stress against element count. It flattens or it does not; either
   way you have shown the result is mesh-independent, which is the question any competent
   reviewer asks first
4. **The assumptions, stated plainly**: 35 MPa knockdown allowable, 2.0 shock factor,
   µ = 0.5 pad friction, linear elastic, creep not modelled

## Order of work

Studies 1, 2 and 4 will confirm the hand calcs and take an hour or so. **Do Study 3 first
if you are short of time** — it is the only one whose answer is not already known, and it is
the one most likely to send you back to the CAD.
