# =====================================================================
#  Dry run for GripperBuild.py, without Fusion
# =====================================================================
#  Stands in a stub for the Fusion API and executes run() so the whole build
#  path is exercised: every part, every feature, every move and boolean. It
#  cannot check that Fusion agrees about geometry - only Fusion can - but it
#  does catch the errors that would otherwise only show up as a dialog after a
#  cold start of the app: a typo in a data key, a part whose ops never run, a
#  feature that produces no body for the next boolean to use.
#
#  The stub classes deliberately expose ONLY the members the script is allowed
#  to touch. Anything else raises AttributeError, which is the point: a
#  permissive mock would pass and tell us nothing.
#
#  Run with Fusion's own interpreter (no Python needed on PATH):
#    & "<Fusion>\Python\python.exe" fusion/selftest.py
# =====================================================================

import os
import sys
import types

HERE = os.path.dirname(os.path.abspath(__file__))

STATS = {'sketches': 0, 'curves': 0, 'extrudes': 0, 'lofts': 0,
         'moves': 0, 'combines': 0, 'planes': 0, 'points': 0,
         'joints_ok': 0, 'joints_failed': 0, 'parts': []}


# ----------------------------------------------------------------- geometry
class Point3D:
    def __init__(self, x, y, z): self.x, self.y, self.z = x, y, z
    @staticmethod
    def create(x, y, z): return Point3D(x, y, z)


class Vector3D:
    def __init__(self, x, y, z): self.x, self.y, self.z = x, y, z
    @staticmethod
    def create(x, y, z): return Vector3D(x, y, z)


class Matrix3D:
    def __init__(self): self.translation = None; self.rotation = None
    @staticmethod
    def create(): return Matrix3D()
    def setToRotation(self, angle, axis, origin): self.rotation = (angle, axis, origin)


class ObjectCollection(list):
    # Fusion's collection adds with .add(), not list.append().
    def add(self, item): self.append(item)
    @staticmethod
    def create(): return ObjectCollection()


class ValueInput:
    def __init__(self, v): self.value = v
    @staticmethod
    def createByReal(v): return ValueInput(v)


# ------------------------------------------------------------------ sketches
class _Curves:
    def __init__(self, sk): self._sk = sk
    def addByTwoPoints(self, a, b):
        self._sk.n += 1; STATS['curves'] += 1
    def addByThreePoints(self, a, m, b):
        self._sk.n += 1; STATS['curves'] += 1


class _CurveHolder:
    def __init__(self, sk):
        self.sketchLines = _Curves(sk)
        self.sketchArcs = _Curves(sk)


class _Profiles:
    def __init__(self, sk): self._sk = sk
    @property
    def count(self):
        # One closed loop goes in, so one profile is what Fusion should find.
        return 1 if self._sk.n else 0
    def item(self, i): return ('profile', self._sk.id, i)


class Sketch:
    _next = 0
    def __init__(self, plane):
        Sketch._next += 1
        self.id = Sketch._next
        self.n = 0
        self.plane = plane
        self.sketchCurves = _CurveHolder(self)
        self.profiles = _Profiles(self)


class _Sketches:
    def add(self, plane):
        STATS['sketches'] += 1
        return Sketch(plane)


# ------------------------------------------------------------------ features
class Body:
    _next = 0
    def __init__(self, vol):
        Body._next += 1
        self.name = 'Body%d' % Body._next
        self.volume = vol
        self.alive = True


class _Bodies:
    def __init__(self, b): self._b = b
    def item(self, i): return self._b


class Feature:
    def __init__(self): self.bodies = _Bodies(Body(1.0))


class _ExtrudeInput:
    def __init__(self, profile, op): self.profile, self.operation = profile, op
    def setDistanceExtent(self, symmetric, dist): self.dist = dist


class _Extrudes:
    def createInput(self, profile, op): return _ExtrudeInput(profile, op)
    def add(self, inp):
        if not hasattr(inp, 'dist'):
            raise AssertionError('extrude added without an extent being set')
        STATS['extrudes'] += 1
        return Feature()


class _LoftSections(list):
    def add(self, p): self.append(p)


class _LoftInput:
    def __init__(self, op):
        self.operation = op
        self.loftSections = _LoftSections()
        self.isSolid = False


class _Lofts:
    def createInput(self, op): return _LoftInput(op)
    def add(self, inp):
        if len(inp.loftSections) != 2:
            raise AssertionError('loft needs exactly two sections, got %d'
                                 % len(inp.loftSections))
        STATS['lofts'] += 1
        return Feature()


class _MoveInput:
    def __init__(self, bodies): self.bodies, self.matrix = bodies, None
    def defineAsFreeMove(self, m): self.matrix = m


class _Moves:
    def createInput2(self, bodies): return _MoveInput(bodies)
    def createInput(self, bodies, m):
        inp = _MoveInput(bodies); inp.matrix = m; return inp
    def add(self, inp):
        if inp.matrix is None:
            raise AssertionError('move added with no transform')
        if len(inp.bodies) != 1:
            raise AssertionError('move expected exactly one body')
        STATS['moves'] += 1
        return inp


class _CombineInput:
    def __init__(self, target, tools):
        self.target, self.tools = target, tools
        self.operation = None
        self.isKeepToolBodies = True


class _Combines:
    def createInput(self, target, tools):
        if not getattr(target, 'alive', False):
            raise AssertionError('combine target is not a live body')
        if len(tools) != 1:
            raise AssertionError('combine expected exactly one tool body')
        return _CombineInput(target, tools)
    def add(self, inp):
        if inp.operation is None:
            raise AssertionError('combine added without an operation')
        STATS['combines'] += 1
        return inp


class _Features:
    def __init__(self):
        self.extrudeFeatures = _Extrudes()
        self.loftFeatures = _Lofts()
        self.moveFeatures = _Moves()
        self.combineFeatures = _Combines()


# ---------------------------------------------------------------- components
class _PlaneInput:
    def setByOffset(self, base, dist): self.base, self.dist = base, dist


class _Planes:
    def createInput(self): return _PlaneInput()
    def add(self, inp):
        if not hasattr(inp, 'dist'):
            raise AssertionError('construction plane added with no offset')
        STATS['planes'] += 1
        return ('plane', inp.dist.value)


class _PointInput:
    def setByPoint(self, p): self.p = p


class _Points:
    def createInput(self): return _PointInput()
    def add(self, inp):
        if not hasattr(inp, 'p'):
            raise AssertionError('construction point added with no position')
        STATS['points'] += 1
        return ('point', inp.p)


class Component:
    def __init__(self, name='comp'):
        self.name = name
        self.sketches = _Sketches()
        self.features = _Features()
        self.constructionPlanes = _Planes()
        self.constructionPoints = _Points()
        self.xYConstructionPlane = ('plane', 0.0)
        self.joints = _Joints()
        self.occurrences = _Occurrences(self)


class _Occurrence:
    def __init__(self, comp): self.component = comp


class _Occurrences:
    def __init__(self, parent): self._parent = parent
    def addNewComponent(self, matrix):
        return _Occurrence(Component())


class _JointInput:
    def __init__(self, g1, g2):
        self.g1, self.g2 = g1, g2
        self.motion = None
    def setAsRevoluteJointMotion(self, d): self.motion = ('rev', d)
    def setAsSliderJointMotion(self, d): self.motion = ('slide', d)


class _Joint:
    def __init__(self): self.name = ''


class _Joints:
    def createInput(self, g1, g2): return _JointInput(g1, g2)
    def add(self, inp):
        if inp.motion is None:
            raise AssertionError('joint added with no motion set')
        STATS['joints_ok'] += 1
        return _Joint()


class JointGeometry:
    @staticmethod
    def createByPoint(p):
        if not (isinstance(p, tuple) and p[0] == 'point'):
            raise AssertionError('joint geometry needs a construction point')
        return ('jg', p)


# ------------------------------------------------------------- app / product
class _Design:
    def __init__(self):
        self.designType = None
        self.rootComponent = Component('root')
    @staticmethod
    def cast(x): return x


class _Documents:
    def __init__(self, app): self._app = app
    def add(self, kind):
        self._app.activeProduct = _Design()
        return ('doc', kind)


class _UI:
    def __init__(self): self.messages = []
    def messageBox(self, text, title=''): self.messages.append((title, text))


class _App:
    _inst = None
    def __init__(self):
        self.userInterface = _UI()
        self.activeProduct = None
        self.documents = _Documents(self)
    @staticmethod
    def get():
        if _App._inst is None:
            _App._inst = _App()
        return _App._inst


# ------------------------------------------------------------ module wiring
core = types.ModuleType('adsk.core')
core.Point3D, core.Vector3D, core.Matrix3D = Point3D, Vector3D, Matrix3D
core.ObjectCollection, core.ValueInput = ObjectCollection, ValueInput
core.Application = _App
core.DocumentTypes = types.SimpleNamespace(FusionDesignDocumentType='design')

fusion = types.ModuleType('adsk.fusion')
fusion.Design = _Design
fusion.DesignTypes = types.SimpleNamespace(ParametricDesignType='parametric')
fusion.FeatureOperations = types.SimpleNamespace(
    NewBodyFeatureOperation='new', CutFeatureOperation='cut',
    JoinFeatureOperation='join')
fusion.JointGeometry = JointGeometry
fusion.JointDirections = types.SimpleNamespace(
    YAxisJointDirection='y', ZAxisJointDirection='z')

adsk = types.ModuleType('adsk')
adsk.core, adsk.fusion = core, fusion
sys.modules['adsk'] = adsk
sys.modules['adsk.core'] = core
sys.modules['adsk.fusion'] = fusion

# ---------------------------------------------------------------- the run
sys.path.insert(0, HERE)
import GripperBuild                                    # noqa: E402

# Every op in the data must turn into features, so count what was asked for.
want_ext = sum(1 for ops in GripperBuild.PARTS.values()
               for o in ops if o['t'] == 'ext')
want_loft = sum(1 for ops in GripperBuild.PARTS.values()
                for o in ops if o['t'] == 'loft')
want_combine = sum(max(0, len(ops) - 1) for ops in GripperBuild.PARTS.values())
want_moves = sum(1 if o['frame'] == 'XY' else 2
                 for ops in GripperBuild.PARTS.values() for o in ops)

GripperBuild.run(None)

ui = _App.get().userInterface
if not ui.messages:
    print('FAIL: run() produced no report at all')
    sys.exit(1)
title, text = ui.messages[-1]
if 'Build failed' in text:
    print('FAIL: the script raised\n' + text)
    sys.exit(1)

checks = [
    ('extrude features', STATS['extrudes'], want_ext),
    ('loft features', STATS['lofts'], want_loft),
    ('boolean combines', STATS['combines'], want_combine),
    ('body moves', STATS['moves'], want_moves),
    ('components', len(GripperBuild.PARTS), len(GripperBuild.EXPECTED_CM3)),
]
bad = [c for c in checks if c[1] != c[2]]

print('--- dry run ---')
for label, got, want in checks:
    print('  %-18s %4d   expected %4d   %s'
          % (label, got, want, 'ok' if got == want else 'MISMATCH'))
print('  %-18s %4d' % ('sketch curves', STATS['curves']))
print('  %-18s %4d' % ('construction planes', STATS['planes']))
print('  %-18s %4d ok' % ('joints', STATS['joints_ok']))

if bad:
    print('\n%d check(s) failed - GripperBuild.py would not build what the '
          'data describes' % len(bad))
    sys.exit(1)
print('\nevery op in the data became the feature it should, and run() '
      'completed without raising')
