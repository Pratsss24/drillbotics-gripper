# Fusion export

`GripperBuild.py` rebuilds the gripper inside Autodesk Fusion as eight
components, each with a live feature tree: sketch, extrude or loft, move,
then join or cut. Regenerate it with:

```
node cad/fusion.mjs
```

## Running it

Fusion → **Utilities → Add-Ins → Scripts and Add-Ins → Scripts**, click the
green **+**, and point it at this folder (`fusion/`). Select *GripperBuild*
and press **Run**. It opens a new document and builds into it, so it never
touches anything you already have open.

Register this folder rather than copying the script into Fusion's own Scripts
directory. A copy stops matching the model the moment `cad/fusion.mjs` runs
again, and a stale build that still looks right is the worst outcome here.

When it finishes it shows a report: one line per component with the volume
Fusion measured against the volume the verified model has. Fusion recomputes
those from its own kernel, so if a feature came out mirrored, or a cut was
built as a join, the numbers part company and the dialog says so. **If any
line says MISMATCH, do not trust the build** — regenerate and re-run rather
than patching the result by hand.

## What it is, and is not

The geometry matches the verified replicad model because the sketch curves are
transcribed from the profiles that model built, not described a second time.

It is **not parametric**. The sketch coordinates are resolved numbers with no
dimensional constraints behind them: you can drag a point, but nothing
follows. Emitting named user parameters would be worse than useless — they
would look like they drive the model while the geometry ignored them. The
parametric source of truth stays in `cad/model.mjs`; change it there and
re-run. Making the Fusion model genuinely parametric means rebuilding each
sketch as a constrained one, which is a separate job from this export.

## Two things worth knowing about the build

**Every sketch is made on the XY plane and the body is then moved into place.**
Nothing relies on how Fusion orients its own XZ plane. Getting that wrong
mirrors a part while leaving it looking entirely plausible, which is a failure
mode worth designing out rather than testing for.

**No sketch ever holds more than one loop.** A sketch with an outer loop and a
hole offers Fusion two candidate profiles, and picking the wrong one silently
fills the hole. The emitter splits those: outer loops are added, inner loops
are cut over the same span, so there is only ever one profile to take. The
script asserts that count and stops if it is not 1.

## Checking it without opening Fusion

```
& "<Fusion>\Python\python.exe" fusion/selftest.py
```

`selftest.py` stubs the Fusion API and executes `run()`, so the whole build
path is exercised — every part, feature, move and boolean — and it checks that
the number of features built equals the number the data describes. It cannot
tell you that Fusion agrees about the geometry; only Fusion can, which is what
the volume report at the end of the real run is for.

The stub exposes only the API members the script is allowed to touch, so
anything else raises `AttributeError`. A permissive mock would pass and tell
you nothing.

Fusion's interpreter lives under
`%LOCALAPPDATA%\Autodesk\webdeploy\production\<hash>\Python\python.exe`.
