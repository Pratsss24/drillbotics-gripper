# Reference gripper — reverse-engineered from `arm1.0.zip`

Source: `../Drillbotics/arm1.0.zip` → `gripper assmebly with holder.SLDASM` (SolidWorks, Jan 2021,
a rover-arm manipulator). Read out of the files directly — preview images, the assembly's
component transforms and every sketch/feature dimension value. SolidWorks was not opened, so
**values are exact but which feature each belongs to is inferred** where marked (~).

## Mechanism

Lead-screw driven, **parallel-jaw, double-parallelogram** gripper.

```
 motor ─ Ø6 screw (part 4) ─ nut crosshead (link 3) ─ 2 drive links (link 2)
        ─ 2 bell-cranks (link 1) ─┐
                                  ├─ parallelogram ─ jaw (gripper / gripper2)
        3 idler links (link 4) ───┘
 everything pivots in a two-plate clevis (holder)
```

The jaws stay parallel to each other through the whole stroke because each hangs on two equal
40 mm links whose pivots are 20 mm apart at both ends.

## Parts

| File | Qty | What it is | Dimensions (mm) |
|---|---|---|---|
| `holder` | 1 | Two-plate clevis + rear block, screw passes through the back | plates 2 thick, ~66 wide, ~30 between plates (~); corner R10; 4 pivot holes |
| `link 1` | 2 | Bell-crank: parallelogram arm + drive arm, forked | arms **40** and **30** at **120.47°**, 4 thick plates, fork gap ~14 (~) |
| `link 4` | 3 | Plain idler link | **40** centre-to-centre, 10 wide, 4 thick, Ø5 bores |
| `link 2` | 2 | Short drive link, crosshead → bell-crank | 4 thick (length not dimensioned in the file) |
| `link 3` | 1 | Crosshead / nut | 12 thick, tapped Ø6 through, 2× Ø6 cross holes |
| `part 4` | 1 | Lead screw | Ø6, 40 threaded, ~112 long |
| `gripper`, `gripper2` | 1+1 | Jaws, mirrored | 30 × 20 profile, ~25 deep, 2× Ø6 pin bores at 20 pitch, **R25 concave** grip face, **5 saw teeth** at 5 pitch × 2.5 deep at the tip |
| `pin1` | 5 | Pivot pins | Ø6 class |

## Pivot layout (from the assembly transforms)

| Pivots on the holder | Spacing across the centreline |
|---|---|
| Outer pair | 76.7 mm (±38.4) |
| Inner pair | 36.7 mm (±18.4) |
| Outer-to-inner, each side | 20.0 mm — matches the jaw's 20 mm pin pitch, which is what makes it a parallelogram |

## What carries over to the Drillbotics gripper, and what cannot

| Reference feature | Verdict against `DESIGN_SPEC.md` |
|---|---|
| Parallel jaws on a parallelogram | **Keep** — better than Rev C's swinging jaws for a glass of water and flat samples |
| Curved + serrated jaw face | **Keep the idea**, as R-concave + V-groove + TPU pad (teeth alone would crack glass and chew samples) |
| Two-plate clevis carrying the pivots | **Keep** — maps onto Rev C's double-shear forks |
| Lead screw + nut | **Drop** — the brief says servo; a 180° servo cannot turn a screw. Rev C's Scotch-yoke slider already does the crosshead's job from one servo |
| Sheet-metal 2–4 mm plates | **Thicken** for FDM PETG (Rev C used 5–10 mm sections) |
| No flange, PCB bay, USB or cable route | **Add** from the brief |
