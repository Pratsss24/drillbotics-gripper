FeatureScript 2600;
import(path : "onshape/std/geometry.fs", version : "2600.0");

// =====================================================================
//  Drillbotics gripper - GENERATED FILE, do not edit by hand.
//  Produced by cad/onshape.mjs from the model in cad/model.mjs.
//  Regenerate with:  node cad/onshape.mjs
//
//  Closed pose. Sketch coordinates are resolved numbers: the parametric
//  model lives in the Node scripts, not here.
//
//  To use: create a Feature Studio, paste this in, commit, then in a Part
//  Studio add the features from the custom-features menu. Add them one at a
//  time - each part is independent, so a failure is local to one feature.
// =====================================================================

annotation { "Feature Type Name" : "Gripper body" }
export const gripper_body = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, 0, 0) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk0, "c0", { "start" : vector(-47.5, 0) * millimeter, "mid" : vector(0, 47.5) * millimeter, "end" : vector(47.5, 0) * millimeter });
    skArc(sk0, "c1", { "start" : vector(47.5, 0) * millimeter, "mid" : vector(0, -47.5) * millimeter, "end" : vector(-47.5, 0) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, 0, 8) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skLineSegment(sk1, "c0", { "start" : vector(-24, -28) * millimeter, "end" : vector(24, -28) * millimeter });
    skArc(sk1, "c1", { "start" : vector(24, -28) * millimeter, "mid" : vector(26.828427, -26.828427) * millimeter, "end" : vector(28, -24) * millimeter });
    skLineSegment(sk1, "c2", { "start" : vector(28, -24) * millimeter, "end" : vector(28, 24) * millimeter });
    skArc(sk1, "c3", { "start" : vector(28, 24) * millimeter, "mid" : vector(26.828427, 26.828427) * millimeter, "end" : vector(24, 28) * millimeter });
    skLineSegment(sk1, "c4", { "start" : vector(24, 28) * millimeter, "end" : vector(-24, 28) * millimeter });
    skArc(sk1, "c5", { "start" : vector(-24, 28) * millimeter, "mid" : vector(-26.828427, 26.828427) * millimeter, "end" : vector(-28, 24) * millimeter });
    skLineSegment(sk1, "c6", { "start" : vector(-28, 24) * millimeter, "end" : vector(-28, -24) * millimeter });
    skArc(sk1, "c7", { "start" : vector(-28, -24) * millimeter, "mid" : vector(-26.828427, -26.828427) * millimeter, "end" : vector(-24, -28) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 40 * millimeter });
    opBoolean(context, id + "bo1", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex1", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, 0, 8) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skLineSegment(sk2, "c0", { "start" : vector(-23, -25) * millimeter, "end" : vector(23, -25) * millimeter });
    skArc(sk2, "c1", { "start" : vector(23, -25) * millimeter, "mid" : vector(24.414214, -24.414214) * millimeter, "end" : vector(25, -23) * millimeter });
    skLineSegment(sk2, "c2", { "start" : vector(25, -23) * millimeter, "end" : vector(25, 23) * millimeter });
    skArc(sk2, "c3", { "start" : vector(25, 23) * millimeter, "mid" : vector(24.414214, 24.414214) * millimeter, "end" : vector(23, 25) * millimeter });
    skLineSegment(sk2, "c4", { "start" : vector(23, 25) * millimeter, "end" : vector(-23, 25) * millimeter });
    skArc(sk2, "c5", { "start" : vector(-23, 25) * millimeter, "mid" : vector(-24.414214, 24.414214) * millimeter, "end" : vector(-25, 23) * millimeter });
    skLineSegment(sk2, "c6", { "start" : vector(-25, 23) * millimeter, "end" : vector(-25, -23) * millimeter });
    skArc(sk2, "c7", { "start" : vector(-25, -23) * millimeter, "mid" : vector(-24.414214, -24.414214) * millimeter, "end" : vector(-23, -25) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 40 * millimeter });
    opBoolean(context, id + "bo2", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex2", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk3_0 = newSketchOnPlane(context, id + "sk3_0", {
            "sketchPlane" : plane(vector(0, 0, 8) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skLineSegment(sk3_0, "c0", { "start" : vector(-24, -32) * millimeter, "end" : vector(24, -32) * millimeter });
    skArc(sk3_0, "c1", { "start" : vector(24, -32) * millimeter, "mid" : vector(29.656854, -29.656854) * millimeter, "end" : vector(32, -24) * millimeter });
    skLineSegment(sk3_0, "c2", { "start" : vector(32, -24) * millimeter, "end" : vector(32, 24) * millimeter });
    skArc(sk3_0, "c3", { "start" : vector(32, 24) * millimeter, "mid" : vector(29.656854, 29.656854) * millimeter, "end" : vector(24, 32) * millimeter });
    skLineSegment(sk3_0, "c4", { "start" : vector(24, 32) * millimeter, "end" : vector(-24, 32) * millimeter });
    skArc(sk3_0, "c5", { "start" : vector(-24, 32) * millimeter, "mid" : vector(-29.656854, 29.656854) * millimeter, "end" : vector(-32, 24) * millimeter });
    skLineSegment(sk3_0, "c6", { "start" : vector(-32, 24) * millimeter, "end" : vector(-32, -24) * millimeter });
    skArc(sk3_0, "c7", { "start" : vector(-32, -24) * millimeter, "mid" : vector(-29.656854, -29.656854) * millimeter, "end" : vector(-24, -32) * millimeter });
    skSolve(sk3_0);
    var sk3_1 = newSketchOnPlane(context, id + "sk3_1", {
            "sketchPlane" : plane(vector(0, 0, 12) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skLineSegment(sk3_1, "c0", { "start" : vector(-24, -28) * millimeter, "end" : vector(24, -28) * millimeter });
    skArc(sk3_1, "c1", { "start" : vector(24, -28) * millimeter, "mid" : vector(26.828427, -26.828427) * millimeter, "end" : vector(28, -24) * millimeter });
    skLineSegment(sk3_1, "c2", { "start" : vector(28, -24) * millimeter, "end" : vector(28, 24) * millimeter });
    skArc(sk3_1, "c3", { "start" : vector(28, 24) * millimeter, "mid" : vector(26.828427, 26.828427) * millimeter, "end" : vector(24, 28) * millimeter });
    skLineSegment(sk3_1, "c4", { "start" : vector(24, 28) * millimeter, "end" : vector(-24, 28) * millimeter });
    skArc(sk3_1, "c5", { "start" : vector(-24, 28) * millimeter, "mid" : vector(-26.828427, 26.828427) * millimeter, "end" : vector(-28, 24) * millimeter });
    skLineSegment(sk3_1, "c6", { "start" : vector(-28, 24) * millimeter, "end" : vector(-28, -24) * millimeter });
    skArc(sk3_1, "c7", { "start" : vector(-28, -24) * millimeter, "mid" : vector(-26.828427, -26.828427) * millimeter, "end" : vector(-24, -28) * millimeter });
    skSolve(sk3_1);
    opLoft(context, id + "ex3", { "profileSubqueries" : [
            qSketchRegion(id + "sk3_0"), qSketchRegion(id + "sk3_1") ] });
    opBoolean(context, id + "bo3", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex3", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk4 = newSketchOnPlane(context, id + "sk4", {
            "sketchPlane" : plane(vector(0, -28, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk4, "c0", { "start" : vector(-16, 48) * millimeter, "end" : vector(16, 48) * millimeter });
    skLineSegment(sk4, "c1", { "start" : vector(16, 48) * millimeter, "end" : vector(16, 94) * millimeter });
    skLineSegment(sk4, "c2", { "start" : vector(16, 94) * millimeter, "end" : vector(-16, 94) * millimeter });
    skLineSegment(sk4, "c3", { "start" : vector(-16, 94) * millimeter, "end" : vector(-16, 48) * millimeter });
    skSolve(sk4);
    opExtrude(context, id + "ex4", {
            "entities" : qSketchRegion(id + "sk4"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 33 * millimeter });
    opBoolean(context, id + "bo4", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex4", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk5 = newSketchOnPlane(context, id + "sk5", {
            "sketchPlane" : plane(vector(0, -28, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk5, "c0", { "start" : vector(-28, 48) * millimeter, "end" : vector(-16, 60) * millimeter });
    skLineSegment(sk5, "c1", { "start" : vector(-16, 60) * millimeter, "end" : vector(16, 60) * millimeter });
    skLineSegment(sk5, "c2", { "start" : vector(16, 60) * millimeter, "end" : vector(28, 48) * millimeter });
    skLineSegment(sk5, "c3", { "start" : vector(28, 48) * millimeter, "end" : vector(-28, 48) * millimeter });
    skSolve(sk5);
    opExtrude(context, id + "ex5", {
            "entities" : qSketchRegion(id + "sk5"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 33 * millimeter });
    opBoolean(context, id + "bo5", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex5", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk6 = newSketchOnPlane(context, id + "sk6", {
            "sketchPlane" : plane(vector(0, -25, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk6, "c0", { "start" : vector(-13, 47) * millimeter, "end" : vector(13, 47) * millimeter });
    skLineSegment(sk6, "c1", { "start" : vector(13, 47) * millimeter, "end" : vector(13, 95) * millimeter });
    skLineSegment(sk6, "c2", { "start" : vector(13, 95) * millimeter, "end" : vector(-13, 95) * millimeter });
    skLineSegment(sk6, "c3", { "start" : vector(-13, 95) * millimeter, "end" : vector(-13, 47) * millimeter });
    skSolve(sk6);
    opExtrude(context, id + "ex6", {
            "entities" : qSketchRegion(id + "sk6"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 31 * millimeter });
    opBoolean(context, id + "bo6", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex6", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk7 = newSketchOnPlane(context, id + "sk7", {
            "sketchPlane" : plane(vector(0, -25, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk7, "c0", { "start" : vector(-25, 47) * millimeter, "end" : vector(-13, 61) * millimeter });
    skLineSegment(sk7, "c1", { "start" : vector(-13, 61) * millimeter, "end" : vector(13, 61) * millimeter });
    skLineSegment(sk7, "c2", { "start" : vector(13, 61) * millimeter, "end" : vector(25, 47) * millimeter });
    skLineSegment(sk7, "c3", { "start" : vector(25, 47) * millimeter, "end" : vector(-25, 47) * millimeter });
    skSolve(sk7);
    opExtrude(context, id + "ex7", {
            "entities" : qSketchRegion(id + "sk7"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 31 * millimeter });
    opBoolean(context, id + "bo7", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex7", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk8 = newSketchOnPlane(context, id + "sk8", {
            "sketchPlane" : plane(vector(0, -28, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk8, "c0", { "start" : vector(-8, 94) * millimeter, "end" : vector(8, 94) * millimeter });
    skLineSegment(sk8, "c1", { "start" : vector(8, 94) * millimeter, "end" : vector(8, 100) * millimeter });
    skLineSegment(sk8, "c2", { "start" : vector(8, 100) * millimeter, "end" : vector(-8, 100) * millimeter });
    skLineSegment(sk8, "c3", { "start" : vector(-8, 100) * millimeter, "end" : vector(-8, 94) * millimeter });
    skSolve(sk8);
    opExtrude(context, id + "ex8", {
            "entities" : qSketchRegion(id + "sk8"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 33 * millimeter });
    opBoolean(context, id + "bo8", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex8", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk9 = newSketchOnPlane(context, id + "sk9", {
            "sketchPlane" : plane(vector(0, -2, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk9, "c0", { "start" : vector(-7, 47.25) * millimeter, "mid" : vector(-5, 49.25) * millimeter, "end" : vector(-3, 47.25) * millimeter });
    skArc(sk9, "c1", { "start" : vector(-3, 47.25) * millimeter, "mid" : vector(-5, 45.25) * millimeter, "end" : vector(-7, 47.25) * millimeter });
    skSolve(sk9);
    opExtrude(context, id + "ex9", {
            "entities" : qSketchRegion(id + "sk9"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo9", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex9", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk10 = newSketchOnPlane(context, id + "sk10", {
            "sketchPlane" : plane(vector(0, -2, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk10, "c0", { "start" : vector(3, 47.25) * millimeter, "mid" : vector(5, 49.25) * millimeter, "end" : vector(7, 47.25) * millimeter });
    skArc(sk10, "c1", { "start" : vector(7, 47.25) * millimeter, "mid" : vector(5, 45.25) * millimeter, "end" : vector(3, 47.25) * millimeter });
    skSolve(sk10);
    opExtrude(context, id + "ex10", {
            "entities" : qSketchRegion(id + "sk10"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo10", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex10", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk11 = newSketchOnPlane(context, id + "sk11", {
            "sketchPlane" : plane(vector(0, -2, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk11, "c0", { "start" : vector(-7, 96.75) * millimeter, "mid" : vector(-5, 98.75) * millimeter, "end" : vector(-3, 96.75) * millimeter });
    skArc(sk11, "c1", { "start" : vector(-3, 96.75) * millimeter, "mid" : vector(-5, 94.75) * millimeter, "end" : vector(-7, 96.75) * millimeter });
    skSolve(sk11);
    opExtrude(context, id + "ex11", {
            "entities" : qSketchRegion(id + "sk11"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo11", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex11", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk12 = newSketchOnPlane(context, id + "sk12", {
            "sketchPlane" : plane(vector(0, -2, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk12, "c0", { "start" : vector(3, 96.75) * millimeter, "mid" : vector(5, 98.75) * millimeter, "end" : vector(7, 96.75) * millimeter });
    skArc(sk12, "c1", { "start" : vector(7, 96.75) * millimeter, "mid" : vector(5, 94.75) * millimeter, "end" : vector(3, 96.75) * millimeter });
    skSolve(sk12);
    opExtrude(context, id + "ex12", {
            "entities" : qSketchRegion(id + "sk12"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo12", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex12", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk13 = newSketchOnPlane(context, id + "sk13", {
            "sketchPlane" : plane(vector(0, 0, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk13, "c0", { "start" : vector(-26, 42.75) * millimeter, "end" : vector(26, 42.75) * millimeter });
    skLineSegment(sk13, "c1", { "start" : vector(26, 42.75) * millimeter, "end" : vector(26, 48) * millimeter });
    skLineSegment(sk13, "c2", { "start" : vector(26, 48) * millimeter, "end" : vector(-26, 48) * millimeter });
    skLineSegment(sk13, "c3", { "start" : vector(-26, 48) * millimeter, "end" : vector(-26, 42.75) * millimeter });
    skSolve(sk13);
    opExtrude(context, id + "ex13", {
            "entities" : qSketchRegion(id + "sk13"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 5 * millimeter });
    opBoolean(context, id + "bo13", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex13", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk14 = newSketchOnPlane(context, id + "sk14", {
            "sketchPlane" : plane(vector(0, 0, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk14, "c0", { "start" : vector(-23, 48) * millimeter, "end" : vector(23, 48) * millimeter });
    skLineSegment(sk14, "c1", { "start" : vector(23, 48) * millimeter, "end" : vector(23, 51.75) * millimeter });
    skLineSegment(sk14, "c2", { "start" : vector(23, 51.75) * millimeter, "end" : vector(-23, 51.75) * millimeter });
    skLineSegment(sk14, "c3", { "start" : vector(-23, 51.75) * millimeter, "end" : vector(-23, 48) * millimeter });
    skSolve(sk14);
    opExtrude(context, id + "ex14", {
            "entities" : qSketchRegion(id + "sk14"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 5 * millimeter });
    opBoolean(context, id + "bo14", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex14", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk15 = newSketchOnPlane(context, id + "sk15", {
            "sketchPlane" : plane(vector(0, -1, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk15, "c0", { "start" : vector(-7, 47.25) * millimeter, "mid" : vector(-5, 49.25) * millimeter, "end" : vector(-3, 47.25) * millimeter });
    skArc(sk15, "c1", { "start" : vector(-3, 47.25) * millimeter, "mid" : vector(-5, 45.25) * millimeter, "end" : vector(-7, 47.25) * millimeter });
    skSolve(sk15);
    opExtrude(context, id + "ex15", {
            "entities" : qSketchRegion(id + "sk15"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 7 * millimeter });
    opBoolean(context, id + "bo15", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex15", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk16 = newSketchOnPlane(context, id + "sk16", {
            "sketchPlane" : plane(vector(0, -1, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk16, "c0", { "start" : vector(3, 47.25) * millimeter, "mid" : vector(5, 49.25) * millimeter, "end" : vector(7, 47.25) * millimeter });
    skArc(sk16, "c1", { "start" : vector(7, 47.25) * millimeter, "mid" : vector(5, 45.25) * millimeter, "end" : vector(3, 47.25) * millimeter });
    skSolve(sk16);
    opExtrude(context, id + "ex16", {
            "entities" : qSketchRegion(id + "sk16"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 7 * millimeter });
    opBoolean(context, id + "bo16", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex16", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk17 = newSketchOnPlane(context, id + "sk17", {
            "sketchPlane" : plane(vector(0, 0, -1) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk17, "c0", { "start" : vector(-30.434271, -28.284271) * millimeter, "mid" : vector(-28.284271, -26.134271) * millimeter, "end" : vector(-26.134271, -28.284271) * millimeter });
    skArc(sk17, "c1", { "start" : vector(-26.134271, -28.284271) * millimeter, "mid" : vector(-28.284271, -30.434271) * millimeter, "end" : vector(-30.434271, -28.284271) * millimeter });
    skSolve(sk17);
    opExtrude(context, id + "ex17", {
            "entities" : qSketchRegion(id + "sk17"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 14 * millimeter });
    opBoolean(context, id + "bo17", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex17", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk18 = newSketchOnPlane(context, id + "sk18", {
            "sketchPlane" : plane(vector(0, 0, -1) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk18, "c0", { "start" : vector(-32.284271, -28.284271) * millimeter, "mid" : vector(-28.284271, -24.284271) * millimeter, "end" : vector(-24.284271, -28.284271) * millimeter });
    skArc(sk18, "c1", { "start" : vector(-24.284271, -28.284271) * millimeter, "mid" : vector(-28.284271, -32.284271) * millimeter, "end" : vector(-32.284271, -28.284271) * millimeter });
    skSolve(sk18);
    opExtrude(context, id + "ex18", {
            "entities" : qSketchRegion(id + "sk18"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 4 * millimeter });
    opBoolean(context, id + "bo18", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex18", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk19 = newSketchOnPlane(context, id + "sk19", {
            "sketchPlane" : plane(vector(0, 0, -1) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk19, "c0", { "start" : vector(-30.434271, 28.284271) * millimeter, "mid" : vector(-28.284271, 30.434271) * millimeter, "end" : vector(-26.134271, 28.284271) * millimeter });
    skArc(sk19, "c1", { "start" : vector(-26.134271, 28.284271) * millimeter, "mid" : vector(-28.284271, 26.134271) * millimeter, "end" : vector(-30.434271, 28.284271) * millimeter });
    skSolve(sk19);
    opExtrude(context, id + "ex19", {
            "entities" : qSketchRegion(id + "sk19"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 14 * millimeter });
    opBoolean(context, id + "bo19", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex19", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk20 = newSketchOnPlane(context, id + "sk20", {
            "sketchPlane" : plane(vector(0, 0, -1) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk20, "c0", { "start" : vector(-32.284271, 28.284271) * millimeter, "mid" : vector(-28.284271, 32.284271) * millimeter, "end" : vector(-24.284271, 28.284271) * millimeter });
    skArc(sk20, "c1", { "start" : vector(-24.284271, 28.284271) * millimeter, "mid" : vector(-28.284271, 24.284271) * millimeter, "end" : vector(-32.284271, 28.284271) * millimeter });
    skSolve(sk20);
    opExtrude(context, id + "ex20", {
            "entities" : qSketchRegion(id + "sk20"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 4 * millimeter });
    opBoolean(context, id + "bo20", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex20", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk21 = newSketchOnPlane(context, id + "sk21", {
            "sketchPlane" : plane(vector(0, 0, -1) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk21, "c0", { "start" : vector(26.134271, -28.284271) * millimeter, "mid" : vector(28.284271, -26.134271) * millimeter, "end" : vector(30.434271, -28.284271) * millimeter });
    skArc(sk21, "c1", { "start" : vector(30.434271, -28.284271) * millimeter, "mid" : vector(28.284271, -30.434271) * millimeter, "end" : vector(26.134271, -28.284271) * millimeter });
    skSolve(sk21);
    opExtrude(context, id + "ex21", {
            "entities" : qSketchRegion(id + "sk21"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 14 * millimeter });
    opBoolean(context, id + "bo21", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex21", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk22 = newSketchOnPlane(context, id + "sk22", {
            "sketchPlane" : plane(vector(0, 0, -1) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk22, "c0", { "start" : vector(24.284271, -28.284271) * millimeter, "mid" : vector(28.284271, -24.284271) * millimeter, "end" : vector(32.284271, -28.284271) * millimeter });
    skArc(sk22, "c1", { "start" : vector(32.284271, -28.284271) * millimeter, "mid" : vector(28.284271, -32.284271) * millimeter, "end" : vector(24.284271, -28.284271) * millimeter });
    skSolve(sk22);
    opExtrude(context, id + "ex22", {
            "entities" : qSketchRegion(id + "sk22"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 4 * millimeter });
    opBoolean(context, id + "bo22", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex22", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk23 = newSketchOnPlane(context, id + "sk23", {
            "sketchPlane" : plane(vector(0, 0, -1) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk23, "c0", { "start" : vector(26.134271, 28.284271) * millimeter, "mid" : vector(28.284271, 30.434271) * millimeter, "end" : vector(30.434271, 28.284271) * millimeter });
    skArc(sk23, "c1", { "start" : vector(30.434271, 28.284271) * millimeter, "mid" : vector(28.284271, 26.134271) * millimeter, "end" : vector(26.134271, 28.284271) * millimeter });
    skSolve(sk23);
    opExtrude(context, id + "ex23", {
            "entities" : qSketchRegion(id + "sk23"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 14 * millimeter });
    opBoolean(context, id + "bo23", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex23", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk24 = newSketchOnPlane(context, id + "sk24", {
            "sketchPlane" : plane(vector(0, 0, -1) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk24, "c0", { "start" : vector(24.284271, 28.284271) * millimeter, "mid" : vector(28.284271, 32.284271) * millimeter, "end" : vector(32.284271, 28.284271) * millimeter });
    skArc(sk24, "c1", { "start" : vector(32.284271, 28.284271) * millimeter, "mid" : vector(28.284271, 24.284271) * millimeter, "end" : vector(24.284271, 28.284271) * millimeter });
    skSolve(sk24);
    opExtrude(context, id + "ex24", {
            "entities" : qSketchRegion(id + "sk24"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 4 * millimeter });
    opBoolean(context, id + "bo24", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex24", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk25 = newSketchOnPlane(context, id + "sk25", {
            "sketchPlane" : plane(vector(0, 0, -1) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk25, "c0", { "start" : vector(-8, 0) * millimeter, "mid" : vector(0, 8) * millimeter, "end" : vector(8, 0) * millimeter });
    skArc(sk25, "c1", { "start" : vector(8, 0) * millimeter, "mid" : vector(0, -8) * millimeter, "end" : vector(-8, 0) * millimeter });
    skSolve(sk25);
    opExtrude(context, id + "ex25", {
            "entities" : qSketchRegion(id + "sk25"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 10 * millimeter });
    opBoolean(context, id + "bo25", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex25", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk26 = newSketchOnPlane(context, id + "sk26", {
            "sketchPlane" : plane(vector(0, 0, 10) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skLineSegment(sk26, "c0", { "start" : vector(-23, -25) * millimeter, "end" : vector(23, -25) * millimeter });
    skArc(sk26, "c1", { "start" : vector(23, -25) * millimeter, "mid" : vector(24.414214, -24.414214) * millimeter, "end" : vector(25, -23) * millimeter });
    skLineSegment(sk26, "c2", { "start" : vector(25, -23) * millimeter, "end" : vector(25, 23) * millimeter });
    skArc(sk26, "c3", { "start" : vector(25, 23) * millimeter, "mid" : vector(24.414214, 24.414214) * millimeter, "end" : vector(23, 25) * millimeter });
    skLineSegment(sk26, "c4", { "start" : vector(23, 25) * millimeter, "end" : vector(-23, 25) * millimeter });
    skArc(sk26, "c5", { "start" : vector(-23, 25) * millimeter, "mid" : vector(-24.414214, 24.414214) * millimeter, "end" : vector(-25, 23) * millimeter });
    skLineSegment(sk26, "c6", { "start" : vector(-25, 23) * millimeter, "end" : vector(-25, -23) * millimeter });
    skArc(sk26, "c7", { "start" : vector(-25, -23) * millimeter, "mid" : vector(-24.414214, -24.414214) * millimeter, "end" : vector(-23, -25) * millimeter });
    skSolve(sk26);
    opExtrude(context, id + "ex26", {
            "entities" : qSketchRegion(id + "sk26"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 2 * millimeter });
    opBoolean(context, id + "bo26", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex26", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk27 = newSketchOnPlane(context, id + "sk27", {
            "sketchPlane" : plane(vector(0, 0, 12) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk27, "c0", { "start" : vector(-20, -17) * millimeter, "mid" : vector(-17, -14) * millimeter, "end" : vector(-14, -17) * millimeter });
    skArc(sk27, "c1", { "start" : vector(-14, -17) * millimeter, "mid" : vector(-17, -20) * millimeter, "end" : vector(-20, -17) * millimeter });
    skSolve(sk27);
    opExtrude(context, id + "ex27", {
            "entities" : qSketchRegion(id + "sk27"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 5 * millimeter });
    opBoolean(context, id + "bo27", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex27", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk28 = newSketchOnPlane(context, id + "sk28", {
            "sketchPlane" : plane(vector(0, 0, 10) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk28, "c0", { "start" : vector(-18.05, -17) * millimeter, "mid" : vector(-17, -15.95) * millimeter, "end" : vector(-15.95, -17) * millimeter });
    skArc(sk28, "c1", { "start" : vector(-15.95, -17) * millimeter, "mid" : vector(-17, -18.05) * millimeter, "end" : vector(-18.05, -17) * millimeter });
    skSolve(sk28);
    opExtrude(context, id + "ex28", {
            "entities" : qSketchRegion(id + "sk28"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo28", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex28", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk29 = newSketchOnPlane(context, id + "sk29", {
            "sketchPlane" : plane(vector(0, 0, 12) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk29, "c0", { "start" : vector(-20, 17) * millimeter, "mid" : vector(-17, 20) * millimeter, "end" : vector(-14, 17) * millimeter });
    skArc(sk29, "c1", { "start" : vector(-14, 17) * millimeter, "mid" : vector(-17, 14) * millimeter, "end" : vector(-20, 17) * millimeter });
    skSolve(sk29);
    opExtrude(context, id + "ex29", {
            "entities" : qSketchRegion(id + "sk29"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 5 * millimeter });
    opBoolean(context, id + "bo29", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex29", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk30 = newSketchOnPlane(context, id + "sk30", {
            "sketchPlane" : plane(vector(0, 0, 10) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk30, "c0", { "start" : vector(-18.05, 17) * millimeter, "mid" : vector(-17, 18.05) * millimeter, "end" : vector(-15.95, 17) * millimeter });
    skArc(sk30, "c1", { "start" : vector(-15.95, 17) * millimeter, "mid" : vector(-17, 15.95) * millimeter, "end" : vector(-18.05, 17) * millimeter });
    skSolve(sk30);
    opExtrude(context, id + "ex30", {
            "entities" : qSketchRegion(id + "sk30"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo30", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex30", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk31 = newSketchOnPlane(context, id + "sk31", {
            "sketchPlane" : plane(vector(0, 0, 12) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk31, "c0", { "start" : vector(14, -17) * millimeter, "mid" : vector(17, -14) * millimeter, "end" : vector(20, -17) * millimeter });
    skArc(sk31, "c1", { "start" : vector(20, -17) * millimeter, "mid" : vector(17, -20) * millimeter, "end" : vector(14, -17) * millimeter });
    skSolve(sk31);
    opExtrude(context, id + "ex31", {
            "entities" : qSketchRegion(id + "sk31"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 5 * millimeter });
    opBoolean(context, id + "bo31", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex31", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk32 = newSketchOnPlane(context, id + "sk32", {
            "sketchPlane" : plane(vector(0, 0, 10) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk32, "c0", { "start" : vector(15.95, -17) * millimeter, "mid" : vector(17, -15.95) * millimeter, "end" : vector(18.05, -17) * millimeter });
    skArc(sk32, "c1", { "start" : vector(18.05, -17) * millimeter, "mid" : vector(17, -18.05) * millimeter, "end" : vector(15.95, -17) * millimeter });
    skSolve(sk32);
    opExtrude(context, id + "ex32", {
            "entities" : qSketchRegion(id + "sk32"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo32", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex32", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk33 = newSketchOnPlane(context, id + "sk33", {
            "sketchPlane" : plane(vector(0, 0, 12) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk33, "c0", { "start" : vector(14, 17) * millimeter, "mid" : vector(17, 20) * millimeter, "end" : vector(20, 17) * millimeter });
    skArc(sk33, "c1", { "start" : vector(20, 17) * millimeter, "mid" : vector(17, 14) * millimeter, "end" : vector(14, 17) * millimeter });
    skSolve(sk33);
    opExtrude(context, id + "ex33", {
            "entities" : qSketchRegion(id + "sk33"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 5 * millimeter });
    opBoolean(context, id + "bo33", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex33", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk34 = newSketchOnPlane(context, id + "sk34", {
            "sketchPlane" : plane(vector(0, 0, 10) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skArc(sk34, "c0", { "start" : vector(15.95, 17) * millimeter, "mid" : vector(17, 18.05) * millimeter, "end" : vector(18.05, 17) * millimeter });
    skArc(sk34, "c1", { "start" : vector(18.05, 17) * millimeter, "mid" : vector(17, 15.95) * millimeter, "end" : vector(15.95, 17) * millimeter });
    skSolve(sk34);
    opExtrude(context, id + "ex34", {
            "entities" : qSketchRegion(id + "sk34"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo34", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex34", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk35 = newSketchOnPlane(context, id + "sk35", {
            "sketchPlane" : plane(vector(0, 0, 10) * millimeter, vector(0, 0, 1), vector(1, 0, 0)) });
    skLineSegment(sk35, "c0", { "start" : vector(-4, -25) * millimeter, "end" : vector(4, -25) * millimeter });
    skLineSegment(sk35, "c1", { "start" : vector(4, -25) * millimeter, "end" : vector(4, -19) * millimeter });
    skLineSegment(sk35, "c2", { "start" : vector(4, -19) * millimeter, "end" : vector(-4, -19) * millimeter });
    skLineSegment(sk35, "c3", { "start" : vector(-4, -19) * millimeter, "end" : vector(-4, -25) * millimeter });
    skSolve(sk35);
    opExtrude(context, id + "ex35", {
            "entities" : qSketchRegion(id + "sk35"),
            "direction" : vector(0, 0, 1),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 3 * millimeter });
    opBoolean(context, id + "bo35", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex35", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk36 = newSketchOnPlane(context, id + "sk36", {
            "sketchPlane" : plane(vector(0, -2.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk36, "c0", { "start" : vector(23.5, 25) * millimeter, "end" : vector(29.5, 25) * millimeter });
    skLineSegment(sk36, "c1", { "start" : vector(29.5, 25) * millimeter, "end" : vector(29.5, 35) * millimeter });
    skLineSegment(sk36, "c2", { "start" : vector(29.5, 35) * millimeter, "end" : vector(23.5, 35) * millimeter });
    skLineSegment(sk36, "c3", { "start" : vector(23.5, 35) * millimeter, "end" : vector(23.5, 25) * millimeter });
    skSolve(sk36);
    opExtrude(context, id + "ex36", {
            "entities" : qSketchRegion(id + "sk36"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 5 * millimeter });
    opBoolean(context, id + "bo36", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex36", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk37 = newSketchOnPlane(context, id + "sk37", {
            "sketchPlane" : plane(vector(0, -4, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk37, "c0", { "start" : vector(26.5, 23) * millimeter, "end" : vector(28, 23) * millimeter });
    skLineSegment(sk37, "c1", { "start" : vector(28, 23) * millimeter, "end" : vector(28, 37) * millimeter });
    skLineSegment(sk37, "c2", { "start" : vector(28, 37) * millimeter, "end" : vector(26.5, 37) * millimeter });
    skLineSegment(sk37, "c3", { "start" : vector(26.5, 37) * millimeter, "end" : vector(26.5, 23) * millimeter });
    skSolve(sk37);
    opExtrude(context, id + "ex37", {
            "entities" : qSketchRegion(id + "sk37"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo37", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex37", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk38 = newSketchOnPlane(context, id + "sk38", {
            "sketchPlane" : plane(vector(0, -4, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk38, "c0", { "start" : vector(26.1, 24) * millimeter, "mid" : vector(27, 24.9) * millimeter, "end" : vector(27.9, 24) * millimeter });
    skArc(sk38, "c1", { "start" : vector(27.9, 24) * millimeter, "mid" : vector(27, 23.1) * millimeter, "end" : vector(26.1, 24) * millimeter });
    skSolve(sk38);
    opExtrude(context, id + "ex38", {
            "entities" : qSketchRegion(id + "sk38"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo38", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex38", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk39 = newSketchOnPlane(context, id + "sk39", {
            "sketchPlane" : plane(vector(0, -4, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk39, "c0", { "start" : vector(26.1, 36) * millimeter, "mid" : vector(27, 36.9) * millimeter, "end" : vector(27.9, 36) * millimeter });
    skArc(sk39, "c1", { "start" : vector(27.9, 36) * millimeter, "mid" : vector(27, 35.1) * millimeter, "end" : vector(26.1, 36) * millimeter });
    skSolve(sk39);
    opExtrude(context, id + "ex39", {
            "entities" : qSketchRegion(id + "sk39"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo39", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex39", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk40 = newSketchOnPlane(context, id + "sk40", {
            "sketchPlane" : plane(vector(0, 19, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk40, "c0", { "start" : vector(-27.5, 48) * millimeter, "end" : vector(-24.5, 48) * millimeter });
    skLineSegment(sk40, "c1", { "start" : vector(-24.5, 48) * millimeter, "end" : vector(-24.5, 100) * millimeter });
    skLineSegment(sk40, "c2", { "start" : vector(-24.5, 100) * millimeter, "end" : vector(-27.5, 100) * millimeter });
    skLineSegment(sk40, "c3", { "start" : vector(-27.5, 100) * millimeter, "end" : vector(-27.5, 48) * millimeter });
    skSolve(sk40);
    opExtrude(context, id + "ex40", {
            "entities" : qSketchRegion(id + "sk40"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo40", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex40", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk41 = newSketchOnPlane(context, id + "sk41", {
            "sketchPlane" : plane(vector(0, 19, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk41, "c0", { "start" : vector(-27.5, 94) * millimeter, "end" : vector(-15, 94) * millimeter });
    skLineSegment(sk41, "c1", { "start" : vector(-15, 94) * millimeter, "end" : vector(-15, 100) * millimeter });
    skLineSegment(sk41, "c2", { "start" : vector(-15, 100) * millimeter, "end" : vector(-27.5, 100) * millimeter });
    skLineSegment(sk41, "c3", { "start" : vector(-27.5, 100) * millimeter, "end" : vector(-27.5, 94) * millimeter });
    skSolve(sk41);
    opExtrude(context, id + "ex41", {
            "entities" : qSketchRegion(id + "sk41"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo41", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex41", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk42 = newSketchOnPlane(context, id + "sk42", {
            "sketchPlane" : plane(vector(0, 19, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk42, "c0", { "start" : vector(24.5, 48) * millimeter, "end" : vector(27.5, 48) * millimeter });
    skLineSegment(sk42, "c1", { "start" : vector(27.5, 48) * millimeter, "end" : vector(27.5, 100) * millimeter });
    skLineSegment(sk42, "c2", { "start" : vector(27.5, 100) * millimeter, "end" : vector(24.5, 100) * millimeter });
    skLineSegment(sk42, "c3", { "start" : vector(24.5, 100) * millimeter, "end" : vector(24.5, 48) * millimeter });
    skSolve(sk42);
    opExtrude(context, id + "ex42", {
            "entities" : qSketchRegion(id + "sk42"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo42", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex42", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk43 = newSketchOnPlane(context, id + "sk43", {
            "sketchPlane" : plane(vector(0, 19, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk43, "c0", { "start" : vector(15, 94) * millimeter, "end" : vector(27.5, 94) * millimeter });
    skLineSegment(sk43, "c1", { "start" : vector(27.5, 94) * millimeter, "end" : vector(27.5, 100) * millimeter });
    skLineSegment(sk43, "c2", { "start" : vector(27.5, 100) * millimeter, "end" : vector(15, 100) * millimeter });
    skLineSegment(sk43, "c3", { "start" : vector(15, 100) * millimeter, "end" : vector(15, 94) * millimeter });
    skSolve(sk43);
    opExtrude(context, id + "ex43", {
            "entities" : qSketchRegion(id + "sk43"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo43", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex43", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk44 = newSketchOnPlane(context, id + "sk44", {
            "sketchPlane" : plane(vector(0, -17, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk44, "c0", { "start" : vector(-56, 104) * millimeter, "end" : vector(-56, 114) * millimeter });
    skArc(sk44, "c1", { "start" : vector(-56, 114) * millimeter, "mid" : vector(-54.242641, 118.242641) * millimeter, "end" : vector(-50, 120) * millimeter });
    skLineSegment(sk44, "c2", { "start" : vector(-50, 120) * millimeter, "end" : vector(50, 120) * millimeter });
    skArc(sk44, "c3", { "start" : vector(50, 120) * millimeter, "mid" : vector(54.242641, 118.242641) * millimeter, "end" : vector(56, 114) * millimeter });
    skLineSegment(sk44, "c4", { "start" : vector(56, 114) * millimeter, "end" : vector(56, 104) * millimeter });
    skLineSegment(sk44, "c5", { "start" : vector(56, 104) * millimeter, "end" : vector(16, 80) * millimeter });
    skLineSegment(sk44, "c6", { "start" : vector(16, 80) * millimeter, "end" : vector(-16, 80) * millimeter });
    skLineSegment(sk44, "c7", { "start" : vector(-16, 80) * millimeter, "end" : vector(-56, 104) * millimeter });
    skSolve(sk44);
    opExtrude(context, id + "ex44", {
            "entities" : qSketchRegion(id + "sk44"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 6 * millimeter });
    opBoolean(context, id + "bo44", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex44", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk45 = newSketchOnPlane(context, id + "sk45", {
            "sketchPlane" : plane(vector(0, -25, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk45, "c0", { "start" : vector(-13, 78) * millimeter, "end" : vector(13, 78) * millimeter });
    skLineSegment(sk45, "c1", { "start" : vector(13, 78) * millimeter, "end" : vector(13, 94) * millimeter });
    skLineSegment(sk45, "c2", { "start" : vector(13, 94) * millimeter, "end" : vector(-13, 94) * millimeter });
    skLineSegment(sk45, "c3", { "start" : vector(-13, 94) * millimeter, "end" : vector(-13, 78) * millimeter });
    skSolve(sk45);
    opExtrude(context, id + "ex45", {
            "entities" : qSketchRegion(id + "sk45"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 31 * millimeter });
    opBoolean(context, id + "bo45", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex45", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk46 = newSketchOnPlane(context, id + "sk46", {
            "sketchPlane" : plane(vector(0, 6, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk46, "c0", { "start" : vector(56, 104) * millimeter, "end" : vector(56, 114) * millimeter });
    skArc(sk46, "c1", { "start" : vector(56, 114) * millimeter, "mid" : vector(54.242641, 118.242641) * millimeter, "end" : vector(50, 120) * millimeter });
    skLineSegment(sk46, "c2", { "start" : vector(50, 120) * millimeter, "end" : vector(-50, 120) * millimeter });
    skArc(sk46, "c3", { "start" : vector(-50, 120) * millimeter, "mid" : vector(-54.242641, 118.242641) * millimeter, "end" : vector(-56, 114) * millimeter });
    skLineSegment(sk46, "c4", { "start" : vector(-56, 114) * millimeter, "end" : vector(-56, 104) * millimeter });
    skLineSegment(sk46, "c5", { "start" : vector(-56, 104) * millimeter, "end" : vector(56, 104) * millimeter });
    skSolve(sk46);
    opExtrude(context, id + "ex46", {
            "entities" : qSketchRegion(id + "sk46"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 6 * millimeter });
    opBoolean(context, id + "bo46", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex46", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk47 = newSketchOnPlane(context, id + "sk47", {
            "sketchPlane" : plane(vector(0, -17, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk47, "c0", { "start" : vector(-9, 100) * millimeter, "end" : vector(9, 100) * millimeter });
    skLineSegment(sk47, "c1", { "start" : vector(9, 100) * millimeter, "end" : vector(9, 120) * millimeter });
    skLineSegment(sk47, "c2", { "start" : vector(9, 120) * millimeter, "end" : vector(-9, 120) * millimeter });
    skLineSegment(sk47, "c3", { "start" : vector(-9, 120) * millimeter, "end" : vector(-9, 100) * millimeter });
    skSolve(sk47);
    opExtrude(context, id + "ex47", {
            "entities" : qSketchRegion(id + "sk47"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 29 * millimeter });
    opBoolean(context, id + "bo47", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex47", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk48 = newSketchOnPlane(context, id + "sk48", {
            "sketchPlane" : plane(vector(0, -17, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk48, "c0", { "start" : vector(-56, 104) * millimeter, "end" : vector(-52, 104) * millimeter });
    skLineSegment(sk48, "c1", { "start" : vector(-52, 104) * millimeter, "end" : vector(-52, 112) * millimeter });
    skLineSegment(sk48, "c2", { "start" : vector(-52, 112) * millimeter, "end" : vector(-56, 112) * millimeter });
    skLineSegment(sk48, "c3", { "start" : vector(-56, 112) * millimeter, "end" : vector(-56, 104) * millimeter });
    skSolve(sk48);
    opExtrude(context, id + "ex48", {
            "entities" : qSketchRegion(id + "sk48"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 29 * millimeter });
    opBoolean(context, id + "bo48", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex48", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk49 = newSketchOnPlane(context, id + "sk49", {
            "sketchPlane" : plane(vector(0, 5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk49, "c0", { "start" : vector(-16, 89.5) * millimeter, "end" : vector(-13, 89.5) * millimeter });
    skLineSegment(sk49, "c1", { "start" : vector(-13, 89.5) * millimeter, "end" : vector(-13, 94) * millimeter });
    skLineSegment(sk49, "c2", { "start" : vector(-13, 94) * millimeter, "end" : vector(-16, 94) * millimeter });
    skLineSegment(sk49, "c3", { "start" : vector(-16, 94) * millimeter, "end" : vector(-16, 89.5) * millimeter });
    skSolve(sk49);
    opExtrude(context, id + "ex49", {
            "entities" : qSketchRegion(id + "sk49"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 14.5 * millimeter });
    opBoolean(context, id + "bo49", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex49", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk50 = newSketchOnPlane(context, id + "sk50", {
            "sketchPlane" : plane(vector(0, 11, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk50, "c0", { "start" : vector(-27.5, 93) * millimeter, "end" : vector(-15, 93) * millimeter });
    skLineSegment(sk50, "c1", { "start" : vector(-15, 93) * millimeter, "end" : vector(-15, 108) * millimeter });
    skLineSegment(sk50, "c2", { "start" : vector(-15, 108) * millimeter, "end" : vector(-27.5, 108) * millimeter });
    skLineSegment(sk50, "c3", { "start" : vector(-27.5, 108) * millimeter, "end" : vector(-27.5, 93) * millimeter });
    skSolve(sk50);
    opExtrude(context, id + "ex50", {
            "entities" : qSketchRegion(id + "sk50"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8.5 * millimeter });
    opBoolean(context, id + "bo50", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex50", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk51 = newSketchOnPlane(context, id + "sk51", {
            "sketchPlane" : plane(vector(-27.5, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0)) });
    skLineSegment(sk51, "c0", { "start" : vector(11.5, 107.5) * millimeter, "end" : vector(16, 107.5) * millimeter });
    skLineSegment(sk51, "c1", { "start" : vector(16, 107.5) * millimeter, "end" : vector(11.5, 112) * millimeter });
    skLineSegment(sk51, "c2", { "start" : vector(11.5, 112) * millimeter, "end" : vector(11.5, 107.5) * millimeter });
    skSolve(sk51);
    opExtrude(context, id + "ex51", {
            "entities" : qSketchRegion(id + "sk51"),
            "direction" : vector(1, 0, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 12.5 * millimeter });
    opBoolean(context, id + "bo51", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex51", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk52 = newSketchOnPlane(context, id + "sk52", {
            "sketchPlane" : plane(vector(-27.5, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0)) });
    skLineSegment(sk52, "c0", { "start" : vector(11.5, 104.5) * millimeter, "end" : vector(8, 104.5) * millimeter });
    skLineSegment(sk52, "c1", { "start" : vector(8, 104.5) * millimeter, "end" : vector(11.5, 101) * millimeter });
    skLineSegment(sk52, "c2", { "start" : vector(11.5, 101) * millimeter, "end" : vector(11.5, 104.5) * millimeter });
    skSolve(sk52);
    opExtrude(context, id + "ex52", {
            "entities" : qSketchRegion(id + "sk52"),
            "direction" : vector(1, 0, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 12.5 * millimeter });
    opBoolean(context, id + "bo52", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex52", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk53 = newSketchOnPlane(context, id + "sk53", {
            "sketchPlane" : plane(vector(-27.5, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0)) });
    skLineSegment(sk53, "c0", { "start" : vector(19, 99.5) * millimeter, "end" : vector(22.5, 99.5) * millimeter });
    skLineSegment(sk53, "c1", { "start" : vector(22.5, 99.5) * millimeter, "end" : vector(19, 103) * millimeter });
    skLineSegment(sk53, "c2", { "start" : vector(19, 103) * millimeter, "end" : vector(19, 99.5) * millimeter });
    skSolve(sk53);
    opExtrude(context, id + "ex53", {
            "entities" : qSketchRegion(id + "sk53"),
            "direction" : vector(1, 0, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 12.5 * millimeter });
    opBoolean(context, id + "bo53", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex53", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk54 = newSketchOnPlane(context, id + "sk54", {
            "sketchPlane" : plane(vector(0, 19, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk54, "c0", { "start" : vector(-24.5, 93) * millimeter, "end" : vector(-23.5, 94.3) * millimeter });
    skLineSegment(sk54, "c1", { "start" : vector(-23.5, 94.3) * millimeter, "end" : vector(-24.5, 94.3) * millimeter });
    skLineSegment(sk54, "c2", { "start" : vector(-24.5, 94.3) * millimeter, "end" : vector(-24.5, 93) * millimeter });
    skSolve(sk54);
    opExtrude(context, id + "ex54", {
            "entities" : qSketchRegion(id + "sk54"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo54", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex54", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk55 = newSketchOnPlane(context, id + "sk55", {
            "sketchPlane" : plane(vector(0, -18, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk55, "c0", { "start" : vector(-25.7, 112) * millimeter, "mid" : vector(-23, 114.7) * millimeter, "end" : vector(-20.3, 112) * millimeter });
    skArc(sk55, "c1", { "start" : vector(-20.3, 112) * millimeter, "mid" : vector(-23, 109.3) * millimeter, "end" : vector(-25.7, 112) * millimeter });
    skSolve(sk55);
    opExtrude(context, id + "ex55", {
            "entities" : qSketchRegion(id + "sk55"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 35 * millimeter });
    opBoolean(context, id + "bo55", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex55", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk56 = newSketchOnPlane(context, id + "sk56", {
            "sketchPlane" : plane(vector(0, -18, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk56, "c0", { "start" : vector(-45.7, 112) * millimeter, "mid" : vector(-43, 114.7) * millimeter, "end" : vector(-40.3, 112) * millimeter });
    skArc(sk56, "c1", { "start" : vector(-40.3, 112) * millimeter, "mid" : vector(-43, 109.3) * millimeter, "end" : vector(-45.7, 112) * millimeter });
    skSolve(sk56);
    opExtrude(context, id + "ex56", {
            "entities" : qSketchRegion(id + "sk56"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 35 * millimeter });
    opBoolean(context, id + "bo56", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex56", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk57 = newSketchOnPlane(context, id + "sk57", {
            "sketchPlane" : plane(vector(0, -17, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk57, "c0", { "start" : vector(52, 104) * millimeter, "end" : vector(56, 104) * millimeter });
    skLineSegment(sk57, "c1", { "start" : vector(56, 104) * millimeter, "end" : vector(56, 112) * millimeter });
    skLineSegment(sk57, "c2", { "start" : vector(56, 112) * millimeter, "end" : vector(52, 112) * millimeter });
    skLineSegment(sk57, "c3", { "start" : vector(52, 112) * millimeter, "end" : vector(52, 104) * millimeter });
    skSolve(sk57);
    opExtrude(context, id + "ex57", {
            "entities" : qSketchRegion(id + "sk57"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 29 * millimeter });
    opBoolean(context, id + "bo57", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex57", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk58 = newSketchOnPlane(context, id + "sk58", {
            "sketchPlane" : plane(vector(0, 5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk58, "c0", { "start" : vector(13, 89.5) * millimeter, "end" : vector(16, 89.5) * millimeter });
    skLineSegment(sk58, "c1", { "start" : vector(16, 89.5) * millimeter, "end" : vector(16, 94) * millimeter });
    skLineSegment(sk58, "c2", { "start" : vector(16, 94) * millimeter, "end" : vector(13, 94) * millimeter });
    skLineSegment(sk58, "c3", { "start" : vector(13, 94) * millimeter, "end" : vector(13, 89.5) * millimeter });
    skSolve(sk58);
    opExtrude(context, id + "ex58", {
            "entities" : qSketchRegion(id + "sk58"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 14.5 * millimeter });
    opBoolean(context, id + "bo58", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex58", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk59 = newSketchOnPlane(context, id + "sk59", {
            "sketchPlane" : plane(vector(0, 11, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk59, "c0", { "start" : vector(15, 93) * millimeter, "end" : vector(27.5, 93) * millimeter });
    skLineSegment(sk59, "c1", { "start" : vector(27.5, 93) * millimeter, "end" : vector(27.5, 108) * millimeter });
    skLineSegment(sk59, "c2", { "start" : vector(27.5, 108) * millimeter, "end" : vector(15, 108) * millimeter });
    skLineSegment(sk59, "c3", { "start" : vector(15, 108) * millimeter, "end" : vector(15, 93) * millimeter });
    skSolve(sk59);
    opExtrude(context, id + "ex59", {
            "entities" : qSketchRegion(id + "sk59"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8.5 * millimeter });
    opBoolean(context, id + "bo59", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex59", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk60 = newSketchOnPlane(context, id + "sk60", {
            "sketchPlane" : plane(vector(15, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0)) });
    skLineSegment(sk60, "c0", { "start" : vector(11.5, 107.5) * millimeter, "end" : vector(16, 107.5) * millimeter });
    skLineSegment(sk60, "c1", { "start" : vector(16, 107.5) * millimeter, "end" : vector(11.5, 112) * millimeter });
    skLineSegment(sk60, "c2", { "start" : vector(11.5, 112) * millimeter, "end" : vector(11.5, 107.5) * millimeter });
    skSolve(sk60);
    opExtrude(context, id + "ex60", {
            "entities" : qSketchRegion(id + "sk60"),
            "direction" : vector(1, 0, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 12.5 * millimeter });
    opBoolean(context, id + "bo60", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex60", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk61 = newSketchOnPlane(context, id + "sk61", {
            "sketchPlane" : plane(vector(15, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0)) });
    skLineSegment(sk61, "c0", { "start" : vector(11.5, 104.5) * millimeter, "end" : vector(8, 104.5) * millimeter });
    skLineSegment(sk61, "c1", { "start" : vector(8, 104.5) * millimeter, "end" : vector(11.5, 101) * millimeter });
    skLineSegment(sk61, "c2", { "start" : vector(11.5, 101) * millimeter, "end" : vector(11.5, 104.5) * millimeter });
    skSolve(sk61);
    opExtrude(context, id + "ex61", {
            "entities" : qSketchRegion(id + "sk61"),
            "direction" : vector(1, 0, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 12.5 * millimeter });
    opBoolean(context, id + "bo61", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex61", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk62 = newSketchOnPlane(context, id + "sk62", {
            "sketchPlane" : plane(vector(15, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0)) });
    skLineSegment(sk62, "c0", { "start" : vector(19, 99.5) * millimeter, "end" : vector(22.5, 99.5) * millimeter });
    skLineSegment(sk62, "c1", { "start" : vector(22.5, 99.5) * millimeter, "end" : vector(19, 103) * millimeter });
    skLineSegment(sk62, "c2", { "start" : vector(19, 103) * millimeter, "end" : vector(19, 99.5) * millimeter });
    skSolve(sk62);
    opExtrude(context, id + "ex62", {
            "entities" : qSketchRegion(id + "sk62"),
            "direction" : vector(1, 0, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 12.5 * millimeter });
    opBoolean(context, id + "bo62", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex62", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk63 = newSketchOnPlane(context, id + "sk63", {
            "sketchPlane" : plane(vector(0, 19, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk63, "c0", { "start" : vector(24.5, 93) * millimeter, "end" : vector(23.5, 94.3) * millimeter });
    skLineSegment(sk63, "c1", { "start" : vector(23.5, 94.3) * millimeter, "end" : vector(24.5, 94.3) * millimeter });
    skLineSegment(sk63, "c2", { "start" : vector(24.5, 94.3) * millimeter, "end" : vector(24.5, 93) * millimeter });
    skSolve(sk63);
    opExtrude(context, id + "ex63", {
            "entities" : qSketchRegion(id + "sk63"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo63", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex63", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk64 = newSketchOnPlane(context, id + "sk64", {
            "sketchPlane" : plane(vector(0, -18, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk64, "c0", { "start" : vector(20.3, 112) * millimeter, "mid" : vector(23, 114.7) * millimeter, "end" : vector(25.7, 112) * millimeter });
    skArc(sk64, "c1", { "start" : vector(25.7, 112) * millimeter, "mid" : vector(23, 109.3) * millimeter, "end" : vector(20.3, 112) * millimeter });
    skSolve(sk64);
    opExtrude(context, id + "ex64", {
            "entities" : qSketchRegion(id + "sk64"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 35 * millimeter });
    opBoolean(context, id + "bo64", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex64", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk65 = newSketchOnPlane(context, id + "sk65", {
            "sketchPlane" : plane(vector(0, -18, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk65, "c0", { "start" : vector(40.3, 112) * millimeter, "mid" : vector(43, 114.7) * millimeter, "end" : vector(45.7, 112) * millimeter });
    skArc(sk65, "c1", { "start" : vector(45.7, 112) * millimeter, "mid" : vector(43, 109.3) * millimeter, "end" : vector(40.3, 112) * millimeter });
    skSolve(sk65);
    opExtrude(context, id + "ex65", {
            "entities" : qSketchRegion(id + "sk65"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 35 * millimeter });
    opBoolean(context, id + "bo65", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex65", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    });

annotation { "Feature Type Name" : "Gripper slider" }
export const gripper_slider = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, 20, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk0, "c0", { "start" : vector(-21, 69) * millimeter, "end" : vector(21, 69) * millimeter });
    skArc(sk0, "c1", { "start" : vector(21, 69) * millimeter, "mid" : vector(23.12132, 69.87868) * millimeter, "end" : vector(24, 72) * millimeter });
    skLineSegment(sk0, "c2", { "start" : vector(24, 72) * millimeter, "end" : vector(24, 90) * millimeter });
    skArc(sk0, "c3", { "start" : vector(24, 90) * millimeter, "mid" : vector(23.12132, 92.12132) * millimeter, "end" : vector(21, 93) * millimeter });
    skLineSegment(sk0, "c4", { "start" : vector(21, 93) * millimeter, "end" : vector(-21, 93) * millimeter });
    skArc(sk0, "c5", { "start" : vector(-21, 93) * millimeter, "mid" : vector(-23.12132, 92.12132) * millimeter, "end" : vector(-24, 90) * millimeter });
    skLineSegment(sk0, "c6", { "start" : vector(-24, 90) * millimeter, "end" : vector(-24, 72) * millimeter });
    skArc(sk0, "c7", { "start" : vector(-24, 72) * millimeter, "mid" : vector(-23.12132, 69.87868) * millimeter, "end" : vector(-21, 69) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 6 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, 19, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk1, "c0", { "start" : vector(-9.5, 77.9) * millimeter, "end" : vector(9.5, 77.9) * millimeter });
    skArc(sk1, "c1", { "start" : vector(9.5, 77.9) * millimeter, "mid" : vector(11.267767, 78.632233) * millimeter, "end" : vector(12, 80.4) * millimeter });
    skLineSegment(sk1, "c2", { "start" : vector(12, 80.4) * millimeter, "end" : vector(12, 81.6) * millimeter });
    skArc(sk1, "c3", { "start" : vector(12, 81.6) * millimeter, "mid" : vector(11.267767, 83.367767) * millimeter, "end" : vector(9.5, 84.1) * millimeter });
    skLineSegment(sk1, "c4", { "start" : vector(9.5, 84.1) * millimeter, "end" : vector(-9.5, 84.1) * millimeter });
    skArc(sk1, "c5", { "start" : vector(-9.5, 84.1) * millimeter, "mid" : vector(-11.267767, 83.367767) * millimeter, "end" : vector(-12, 81.6) * millimeter });
    skLineSegment(sk1, "c6", { "start" : vector(-12, 81.6) * millimeter, "end" : vector(-12, 80.4) * millimeter });
    skArc(sk1, "c7", { "start" : vector(-12, 80.4) * millimeter, "mid" : vector(-11.267767, 78.632233) * millimeter, "end" : vector(-9.5, 77.9) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 8 * millimeter });
    opBoolean(context, id + "bo1", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex1", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, 11, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk2, "c0", { "start" : vector(-13, 81) * millimeter, "mid" : vector(-18, 76) * millimeter, "end" : vector(-23, 81) * millimeter });
    skLineSegment(sk2, "c1", { "start" : vector(-23, 81) * millimeter, "end" : vector(-23, 87) * millimeter });
    skLineSegment(sk2, "c2", { "start" : vector(-23, 87) * millimeter, "end" : vector(-13, 87) * millimeter });
    skLineSegment(sk2, "c3", { "start" : vector(-13, 87) * millimeter, "end" : vector(-13, 81) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 9.1 * millimeter });
    opBoolean(context, id + "bo2", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex2", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk3_0 = newSketchOnPlane(context, id + "sk3_0", {
            "sketchPlane" : plane(vector(0, 19, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk3_0, "c0", { "start" : vector(-13, 81) * millimeter, "mid" : vector(-18, 76) * millimeter, "end" : vector(-23, 81) * millimeter });
    skLineSegment(sk3_0, "c1", { "start" : vector(-23, 81) * millimeter, "end" : vector(-23, 87) * millimeter });
    skLineSegment(sk3_0, "c2", { "start" : vector(-23, 87) * millimeter, "end" : vector(-13, 87) * millimeter });
    skLineSegment(sk3_0, "c3", { "start" : vector(-13, 87) * millimeter, "end" : vector(-13, 81) * millimeter });
    skSolve(sk3_0);
    var sk3_1 = newSketchOnPlane(context, id + "sk3_1", {
            "sketchPlane" : plane(vector(0, 20, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk3_1, "c0", { "start" : vector(-12, 81) * millimeter, "mid" : vector(-18, 75) * millimeter, "end" : vector(-24, 81) * millimeter });
    skLineSegment(sk3_1, "c1", { "start" : vector(-24, 81) * millimeter, "end" : vector(-24, 87) * millimeter });
    skArc(sk3_1, "c2", { "start" : vector(-24, 87) * millimeter, "mid" : vector(-23.707107, 87.707107) * millimeter, "end" : vector(-23, 88) * millimeter });
    skLineSegment(sk3_1, "c3", { "start" : vector(-23, 88) * millimeter, "end" : vector(-13, 88) * millimeter });
    skArc(sk3_1, "c4", { "start" : vector(-13, 88) * millimeter, "mid" : vector(-12.292893, 87.707107) * millimeter, "end" : vector(-12, 87) * millimeter });
    skLineSegment(sk3_1, "c5", { "start" : vector(-12, 87) * millimeter, "end" : vector(-12, 81) * millimeter });
    skSolve(sk3_1);
    opLoft(context, id + "ex3", { "profileSubqueries" : [
            qSketchRegion(id + "sk3_0"), qSketchRegion(id + "sk3_1") ] });
    opBoolean(context, id + "bo3", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex3", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk4 = newSketchOnPlane(context, id + "sk4", {
            "sketchPlane" : plane(vector(0, 10, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk4, "c0", { "start" : vector(-20.7, 81) * millimeter, "mid" : vector(-18, 83.7) * millimeter, "end" : vector(-15.3, 81) * millimeter });
    skArc(sk4, "c1", { "start" : vector(-15.3, 81) * millimeter, "mid" : vector(-18, 78.3) * millimeter, "end" : vector(-20.7, 81) * millimeter });
    skSolve(sk4);
    opExtrude(context, id + "ex4", {
            "entities" : qSketchRegion(id + "sk4"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 17 * millimeter });
    opBoolean(context, id + "bo4", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex4", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk5 = newSketchOnPlane(context, id + "sk5", {
            "sketchPlane" : plane(vector(0, 11, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk5, "c0", { "start" : vector(23, 81) * millimeter, "mid" : vector(18, 76) * millimeter, "end" : vector(13, 81) * millimeter });
    skLineSegment(sk5, "c1", { "start" : vector(13, 81) * millimeter, "end" : vector(13, 87) * millimeter });
    skLineSegment(sk5, "c2", { "start" : vector(13, 87) * millimeter, "end" : vector(23, 87) * millimeter });
    skLineSegment(sk5, "c3", { "start" : vector(23, 87) * millimeter, "end" : vector(23, 81) * millimeter });
    skSolve(sk5);
    opExtrude(context, id + "ex5", {
            "entities" : qSketchRegion(id + "sk5"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 9.1 * millimeter });
    opBoolean(context, id + "bo5", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex5", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk6_0 = newSketchOnPlane(context, id + "sk6_0", {
            "sketchPlane" : plane(vector(0, 19, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk6_0, "c0", { "start" : vector(23, 81) * millimeter, "mid" : vector(18, 76) * millimeter, "end" : vector(13, 81) * millimeter });
    skLineSegment(sk6_0, "c1", { "start" : vector(13, 81) * millimeter, "end" : vector(13, 87) * millimeter });
    skLineSegment(sk6_0, "c2", { "start" : vector(13, 87) * millimeter, "end" : vector(23, 87) * millimeter });
    skLineSegment(sk6_0, "c3", { "start" : vector(23, 87) * millimeter, "end" : vector(23, 81) * millimeter });
    skSolve(sk6_0);
    var sk6_1 = newSketchOnPlane(context, id + "sk6_1", {
            "sketchPlane" : plane(vector(0, 20, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk6_1, "c0", { "start" : vector(24, 81) * millimeter, "mid" : vector(18, 75) * millimeter, "end" : vector(12, 81) * millimeter });
    skLineSegment(sk6_1, "c1", { "start" : vector(12, 81) * millimeter, "end" : vector(12, 87) * millimeter });
    skArc(sk6_1, "c2", { "start" : vector(12, 87) * millimeter, "mid" : vector(12.292893, 87.707107) * millimeter, "end" : vector(13, 88) * millimeter });
    skLineSegment(sk6_1, "c3", { "start" : vector(13, 88) * millimeter, "end" : vector(23, 88) * millimeter });
    skArc(sk6_1, "c4", { "start" : vector(23, 88) * millimeter, "mid" : vector(23.707107, 87.707107) * millimeter, "end" : vector(24, 87) * millimeter });
    skLineSegment(sk6_1, "c5", { "start" : vector(24, 87) * millimeter, "end" : vector(24, 81) * millimeter });
    skSolve(sk6_1);
    opLoft(context, id + "ex6", { "profileSubqueries" : [
            qSketchRegion(id + "sk6_0"), qSketchRegion(id + "sk6_1") ] });
    opBoolean(context, id + "bo6", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex6", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk7 = newSketchOnPlane(context, id + "sk7", {
            "sketchPlane" : plane(vector(0, 10, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk7, "c0", { "start" : vector(15.3, 81) * millimeter, "mid" : vector(18, 83.7) * millimeter, "end" : vector(20.7, 81) * millimeter });
    skArc(sk7, "c1", { "start" : vector(20.7, 81) * millimeter, "mid" : vector(18, 78.3) * millimeter, "end" : vector(15.3, 81) * millimeter });
    skSolve(sk7);
    opExtrude(context, id + "ex7", {
            "entities" : qSketchRegion(id + "sk7"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 17 * millimeter });
    opBoolean(context, id + "bo7", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex7", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    });

annotation { "Feature Type Name" : "Gripper servo" }
export const gripper_servo = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, -25, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk0, "c0", { "start" : vector(-8, 52) * millimeter, "end" : vector(8, 52) * millimeter });
    skArc(sk0, "c1", { "start" : vector(8, 52) * millimeter, "mid" : vector(9.414214, 52.585786) * millimeter, "end" : vector(10, 54) * millimeter });
    skLineSegment(sk0, "c2", { "start" : vector(10, 54) * millimeter, "end" : vector(10, 90) * millimeter });
    skArc(sk0, "c3", { "start" : vector(10, 90) * millimeter, "mid" : vector(9.414214, 91.414214) * millimeter, "end" : vector(8, 92) * millimeter });
    skLineSegment(sk0, "c4", { "start" : vector(8, 92) * millimeter, "end" : vector(-8, 92) * millimeter });
    skArc(sk0, "c5", { "start" : vector(-8, 92) * millimeter, "mid" : vector(-9.414214, 91.414214) * millimeter, "end" : vector(-10, 90) * millimeter });
    skLineSegment(sk0, "c6", { "start" : vector(-10, 90) * millimeter, "end" : vector(-10, 54) * millimeter });
    skArc(sk0, "c7", { "start" : vector(-10, 54) * millimeter, "mid" : vector(-9.414214, 52.585786) * millimeter, "end" : vector(-8, 52) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 40.5 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, 5.2, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk1, "c0", { "start" : vector(-10, 44.75) * millimeter, "end" : vector(10, 44.75) * millimeter });
    skLineSegment(sk1, "c1", { "start" : vector(10, 44.75) * millimeter, "end" : vector(10, 53.25) * millimeter });
    skLineSegment(sk1, "c2", { "start" : vector(10, 53.25) * millimeter, "end" : vector(-10, 53.25) * millimeter });
    skLineSegment(sk1, "c3", { "start" : vector(-10, 53.25) * millimeter, "end" : vector(-10, 44.75) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 2 * millimeter });
    opBoolean(context, id + "bo1", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex1", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, 5.2, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk2, "c0", { "start" : vector(-10, 90.75) * millimeter, "end" : vector(10, 90.75) * millimeter });
    skLineSegment(sk2, "c1", { "start" : vector(10, 90.75) * millimeter, "end" : vector(10, 99.25) * millimeter });
    skLineSegment(sk2, "c2", { "start" : vector(10, 99.25) * millimeter, "end" : vector(-10, 99.25) * millimeter });
    skLineSegment(sk2, "c3", { "start" : vector(-10, 99.25) * millimeter, "end" : vector(-10, 90.75) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 2 * millimeter });
    opBoolean(context, id + "bo2", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex2", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk3 = newSketchOnPlane(context, id + "sk3", {
            "sketchPlane" : plane(vector(0, 15.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk3, "c0", { "start" : vector(-6, 72) * millimeter, "mid" : vector(0, 78) * millimeter, "end" : vector(6, 72) * millimeter });
    skArc(sk3, "c1", { "start" : vector(6, 72) * millimeter, "mid" : vector(0, 66) * millimeter, "end" : vector(-6, 72) * millimeter });
    skSolve(sk3);
    opExtrude(context, id + "ex3", {
            "entities" : qSketchRegion(id + "sk3"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 1 * millimeter });
    opBoolean(context, id + "bo3", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex3", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk4 = newSketchOnPlane(context, id + "sk4", {
            "sketchPlane" : plane(vector(0, 16.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk4, "c0", { "start" : vector(-2.9, 72) * millimeter, "mid" : vector(0, 74.9) * millimeter, "end" : vector(2.9, 72) * millimeter });
    skArc(sk4, "c1", { "start" : vector(2.9, 72) * millimeter, "mid" : vector(0, 69.1) * millimeter, "end" : vector(-2.9, 72) * millimeter });
    skSolve(sk4);
    opExtrude(context, id + "ex4", {
            "entities" : qSketchRegion(id + "sk4"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 3.5 * millimeter });
    opBoolean(context, id + "bo4", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex4", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    });

annotation { "Feature Type Name" : "Gripper crank" }
export const gripper_crank = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, 16.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk0, "c0", { "start" : vector(-6, 72) * millimeter, "mid" : vector(-5.820855, 73.455214) * millimeter, "end" : vector(-5.294118, 74.823529) * millimeter });
    skArc(sk0, "c1", { "start" : vector(-5.294118, 74.823529) * millimeter, "mid" : vector(-5.074644, 75.393661) * millimeter, "end" : vector(-5, 76) * millimeter });
    skLineSegment(sk0, "c2", { "start" : vector(-5, 76) * millimeter, "end" : vector(-5, 82) * millimeter });
    skArc(sk0, "c3", { "start" : vector(-5, 82) * millimeter, "mid" : vector(-3.828427, 84.828427) * millimeter, "end" : vector(-1, 86) * millimeter });
    skLineSegment(sk0, "c4", { "start" : vector(-1, 86) * millimeter, "end" : vector(1, 86) * millimeter });
    skArc(sk0, "c5", { "start" : vector(1, 86) * millimeter, "mid" : vector(3.828427, 84.828427) * millimeter, "end" : vector(5, 82) * millimeter });
    skLineSegment(sk0, "c6", { "start" : vector(5, 82) * millimeter, "end" : vector(5, 76) * millimeter });
    skArc(sk0, "c7", { "start" : vector(5, 76) * millimeter, "mid" : vector(5.074644, 75.393661) * millimeter, "end" : vector(5.294118, 74.823529) * millimeter });
    skArc(sk0, "c8", { "start" : vector(5.294118, 74.823529) * millimeter, "mid" : vector(5.820855, 73.455214) * millimeter, "end" : vector(6, 72) * millimeter });
    skArc(sk0, "c9", { "start" : vector(6, 72) * millimeter, "mid" : vector(0, 66) * millimeter, "end" : vector(-6, 72) * millimeter });
    skArc(sk0, "c10", { "start" : vector(-5, 81) * millimeter, "mid" : vector(0, 86) * millimeter, "end" : vector(5, 81) * millimeter });
    skArc(sk0, "c11", { "start" : vector(5, 81) * millimeter, "mid" : vector(0, 76) * millimeter, "end" : vector(-5, 81) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 3.5 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, 15.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk1, "c0", { "start" : vector(-3, 72) * millimeter, "mid" : vector(0, 75) * millimeter, "end" : vector(3, 72) * millimeter });
    skArc(sk1, "c1", { "start" : vector(3, 72) * millimeter, "mid" : vector(0, 69) * millimeter, "end" : vector(-3, 72) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 5.5 * millimeter });
    opBoolean(context, id + "bo1", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex1", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, 20, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk2, "c0", { "start" : vector(-3, 81) * millimeter, "mid" : vector(0, 84) * millimeter, "end" : vector(3, 81) * millimeter });
    skArc(sk2, "c1", { "start" : vector(3, 81) * millimeter, "mid" : vector(0, 78) * millimeter, "end" : vector(-3, 81) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 6 * millimeter });
    opBoolean(context, id + "bo2", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex2", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    });

annotation { "Feature Type Name" : "Gripper bellL" }
export const gripper_bellL = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, -10.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk0, "c0", { "start" : vector(-16, 184.663608) * millimeter, "mid" : vector(-9, 191.663608) * millimeter, "end" : vector(-2, 184.663608) * millimeter });
    skArc(sk0, "c1", { "start" : vector(-2, 184.663608) * millimeter, "mid" : vector(-2.356854, 182.457114) * millimeter, "end" : vector(-3.391033, 180.475591) * millimeter });
    skArc(sk0, "c2", { "start" : vector(-3.391033, 180.475591) * millimeter, "mid" : vector(-3.731511, 179.892628) * millimeter, "end" : vector(-3.933013, 179.248293) * millimeter });
    skLineSegment(sk0, "c3", { "start" : vector(-3.933013, 179.248293) * millimeter, "end" : vector(-15.911819, 117.075203) * millimeter });
    skArc(sk0, "c4", { "start" : vector(-15.911819, 117.075203) * millimeter, "mid" : vector(-15.945856, 116.160591) * millimeter, "end" : vector(-15.702543, 115.27828) * millimeter });
    skArc(sk0, "c5", { "start" : vector(-15.702543, 115.27828) * millimeter, "mid" : vector(-15.177607, 113.676357) * millimeter, "end" : vector(-15, 112) * millimeter });
    skArc(sk0, "c6", { "start" : vector(-15, 112) * millimeter, "mid" : vector(-23, 104) * millimeter, "end" : vector(-31, 112) * millimeter });
    skArc(sk0, "c7", { "start" : vector(-31, 112) * millimeter, "mid" : vector(-30.363977, 115.125995) * millimeter, "end" : vector(-28.557039, 117.754939) * millimeter });
    skArc(sk0, "c8", { "start" : vector(-28.557039, 117.754939) * millimeter, "mid" : vector(-28.003325, 118.483688) * millimeter, "end" : vector(-27.695106, 119.345473) * millimeter });
    skLineSegment(sk0, "c9", { "start" : vector(-27.695106, 119.345473) * millimeter, "end" : vector(-15.7163, 181.518564) * millimeter });
    skArc(sk0, "c10", { "start" : vector(-15.7163, 181.518564) * millimeter, "mid" : vector(-15.663978, 182.19164) * millimeter, "end" : vector(-15.763486, 182.859374) * millimeter });
    skArc(sk0, "c11", { "start" : vector(-15.763486, 182.859374) * millimeter, "mid" : vector(-15.94062, 183.753773) * millimeter, "end" : vector(-16, 184.663608) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 16 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, -10.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk1, "c0", { "start" : vector(-47.478923, 97.309851) * millimeter, "mid" : vector(-46.916823, 99.73207) * millimeter, "end" : vector(-45.345416, 101.659188) * millimeter });
    skLineSegment(sk1, "c1", { "start" : vector(-45.345416, 101.659188) * millimeter, "end" : vector(-32.16411, 111.861839) * millimeter });
    skArc(sk1, "c2", { "start" : vector(-32.16411, 111.861839) * millimeter, "mid" : vector(-31.274231, 112.821321) * millimeter, "end" : vector(-30.741645, 114.016662) * millimeter });
    skArc(sk1, "c3", { "start" : vector(-30.741645, 114.016662) * millimeter, "mid" : vector(-21.983428, 119.935148) * millimeter, "end" : vector(-15, 112) * millimeter });
    skArc(sk1, "c4", { "start" : vector(-15, 112) * millimeter, "mid" : vector(-17.339085, 106.347209) * millimeter, "end" : vector(-22.988511, 104.000008) * millimeter });
    skArc(sk1, "c5", { "start" : vector(-22.988511, 104.000008) * millimeter, "mid" : vector(-24.279197, 103.784093) * millimeter, "end" : vector(-25.431125, 103.163166) * millimeter });
    skLineSegment(sk1, "c6", { "start" : vector(-25.431125, 103.163166) * millimeter, "end" : vector(-38.612431, 92.960515) * millimeter });
    skArc(sk1, "c7", { "start" : vector(-38.612431, 92.960515) * millimeter, "mid" : vector(-44.401142, 92.371951) * millimeter, "end" : vector(-47.478923, 97.309851) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 16 * millimeter });
    opBoolean(context, id + "bo1", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex1", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, -11.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk2, "c0", { "start" : vector(-25.7, 112) * millimeter, "mid" : vector(-23, 114.7) * millimeter, "end" : vector(-20.3, 112) * millimeter });
    skArc(sk2, "c1", { "start" : vector(-20.3, 112) * millimeter, "mid" : vector(-23, 109.3) * millimeter, "end" : vector(-25.7, 112) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 18 * millimeter });
    opBoolean(context, id + "bo2", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex2", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk3 = newSketchOnPlane(context, id + "sk3", {
            "sketchPlane" : plane(vector(0, -11.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk3, "c0", { "start" : vector(-11.7, 184.663608) * millimeter, "mid" : vector(-9, 187.363608) * millimeter, "end" : vector(-6.3, 184.663608) * millimeter });
    skArc(sk3, "c1", { "start" : vector(-6.3, 184.663608) * millimeter, "mid" : vector(-9, 181.963608) * millimeter, "end" : vector(-11.7, 184.663608) * millimeter });
    skSolve(sk3);
    opExtrude(context, id + "ex3", {
            "entities" : qSketchRegion(id + "sk3"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 18 * millimeter });
    opBoolean(context, id + "bo3", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex3", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk4 = newSketchOnPlane(context, id + "sk4", {
            "sketchPlane" : plane(vector(0, -11.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk4, "c0", { "start" : vector(-44.678923, 97.309851) * millimeter, "mid" : vector(-41.978923, 100.009851) * millimeter, "end" : vector(-39.278923, 97.309851) * millimeter });
    skArc(sk4, "c1", { "start" : vector(-39.278923, 97.309851) * millimeter, "mid" : vector(-41.978923, 94.609851) * millimeter, "end" : vector(-44.678923, 97.309851) * millimeter });
    skSolve(sk4);
    opExtrude(context, id + "ex4", {
            "entities" : qSketchRegion(id + "sk4"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 18 * millimeter });
    opBoolean(context, id + "bo4", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex4", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    });

annotation { "Feature Type Name" : "Gripper bellR" }
export const gripper_bellR = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, -10.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk0, "c0", { "start" : vector(2, 184.663608) * millimeter, "mid" : vector(9, 191.663608) * millimeter, "end" : vector(16, 184.663608) * millimeter });
    skArc(sk0, "c1", { "start" : vector(16, 184.663608) * millimeter, "mid" : vector(15.94062, 183.753773) * millimeter, "end" : vector(15.763486, 182.859374) * millimeter });
    skArc(sk0, "c2", { "start" : vector(15.763486, 182.859374) * millimeter, "mid" : vector(15.663978, 182.19164) * millimeter, "end" : vector(15.7163, 181.518564) * millimeter });
    skLineSegment(sk0, "c3", { "start" : vector(15.7163, 181.518564) * millimeter, "end" : vector(27.695106, 119.345473) * millimeter });
    skArc(sk0, "c4", { "start" : vector(27.695106, 119.345473) * millimeter, "mid" : vector(28.003325, 118.483688) * millimeter, "end" : vector(28.557039, 117.754939) * millimeter });
    skArc(sk0, "c5", { "start" : vector(28.557039, 117.754939) * millimeter, "mid" : vector(30.363977, 115.125995) * millimeter, "end" : vector(31, 112) * millimeter });
    skArc(sk0, "c6", { "start" : vector(31, 112) * millimeter, "mid" : vector(23, 104) * millimeter, "end" : vector(15, 112) * millimeter });
    skArc(sk0, "c7", { "start" : vector(15, 112) * millimeter, "mid" : vector(15.177607, 113.676357) * millimeter, "end" : vector(15.702543, 115.27828) * millimeter });
    skArc(sk0, "c8", { "start" : vector(15.702543, 115.27828) * millimeter, "mid" : vector(15.945856, 116.160591) * millimeter, "end" : vector(15.911819, 117.075203) * millimeter });
    skLineSegment(sk0, "c9", { "start" : vector(15.911819, 117.075203) * millimeter, "end" : vector(3.933013, 179.248293) * millimeter });
    skArc(sk0, "c10", { "start" : vector(3.933013, 179.248293) * millimeter, "mid" : vector(3.731511, 179.892628) * millimeter, "end" : vector(3.391033, 180.475591) * millimeter });
    skArc(sk0, "c11", { "start" : vector(3.391033, 180.475591) * millimeter, "mid" : vector(2.356854, 182.457114) * millimeter, "end" : vector(2, 184.663608) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 16 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, -10.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk1, "c0", { "start" : vector(47.478923, 97.309851) * millimeter, "mid" : vector(44.401142, 92.371951) * millimeter, "end" : vector(38.612431, 92.960515) * millimeter });
    skLineSegment(sk1, "c1", { "start" : vector(38.612431, 92.960515) * millimeter, "end" : vector(25.431125, 103.163166) * millimeter });
    skArc(sk1, "c2", { "start" : vector(25.431125, 103.163166) * millimeter, "mid" : vector(24.279197, 103.784093) * millimeter, "end" : vector(22.988511, 104.000008) * millimeter });
    skArc(sk1, "c3", { "start" : vector(22.988511, 104.000008) * millimeter, "mid" : vector(17.339085, 106.347209) * millimeter, "end" : vector(15, 112) * millimeter });
    skArc(sk1, "c4", { "start" : vector(15, 112) * millimeter, "mid" : vector(21.983428, 119.935148) * millimeter, "end" : vector(30.741645, 114.016662) * millimeter });
    skArc(sk1, "c5", { "start" : vector(30.741645, 114.016662) * millimeter, "mid" : vector(31.274231, 112.821321) * millimeter, "end" : vector(32.16411, 111.861839) * millimeter });
    skLineSegment(sk1, "c6", { "start" : vector(32.16411, 111.861839) * millimeter, "end" : vector(45.345416, 101.659188) * millimeter });
    skArc(sk1, "c7", { "start" : vector(45.345416, 101.659188) * millimeter, "mid" : vector(46.916823, 99.73207) * millimeter, "end" : vector(47.478923, 97.309851) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 16 * millimeter });
    opBoolean(context, id + "bo1", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex1", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, -11.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk2, "c0", { "start" : vector(20.3, 112) * millimeter, "mid" : vector(23, 114.7) * millimeter, "end" : vector(25.7, 112) * millimeter });
    skArc(sk2, "c1", { "start" : vector(25.7, 112) * millimeter, "mid" : vector(23, 109.3) * millimeter, "end" : vector(20.3, 112) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 18 * millimeter });
    opBoolean(context, id + "bo2", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex2", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk3 = newSketchOnPlane(context, id + "sk3", {
            "sketchPlane" : plane(vector(0, -11.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk3, "c0", { "start" : vector(6.3, 184.663608) * millimeter, "mid" : vector(9, 187.363608) * millimeter, "end" : vector(11.7, 184.663608) * millimeter });
    skArc(sk3, "c1", { "start" : vector(11.7, 184.663608) * millimeter, "mid" : vector(9, 181.963608) * millimeter, "end" : vector(6.3, 184.663608) * millimeter });
    skSolve(sk3);
    opExtrude(context, id + "ex3", {
            "entities" : qSketchRegion(id + "sk3"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 18 * millimeter });
    opBoolean(context, id + "bo3", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex3", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk4 = newSketchOnPlane(context, id + "sk4", {
            "sketchPlane" : plane(vector(0, -11.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk4, "c0", { "start" : vector(39.278923, 97.309851) * millimeter, "mid" : vector(41.978923, 100.009851) * millimeter, "end" : vector(44.678923, 97.309851) * millimeter });
    skArc(sk4, "c1", { "start" : vector(44.678923, 97.309851) * millimeter, "mid" : vector(41.978923, 94.609851) * millimeter, "end" : vector(39.278923, 97.309851) * millimeter });
    skSolve(sk4);
    opExtrude(context, id + "ex4", {
            "entities" : qSketchRegion(id + "sk4"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 18 * millimeter });
    opBoolean(context, id + "bo4", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex4", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    });

annotation { "Feature Type Name" : "Gripper idlerL" }
export const gripper_idlerL = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, -10.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk0, "c0", { "start" : vector(-36, 184.663608) * millimeter, "mid" : vector(-29, 191.663608) * millimeter, "end" : vector(-22, 184.663608) * millimeter });
    skArc(sk0, "c1", { "start" : vector(-22, 184.663608) * millimeter, "mid" : vector(-22.356854, 182.457114) * millimeter, "end" : vector(-23.391033, 180.475591) * millimeter });
    skArc(sk0, "c2", { "start" : vector(-23.391033, 180.475591) * millimeter, "mid" : vector(-23.731511, 179.892628) * millimeter, "end" : vector(-23.933013, 179.248293) * millimeter });
    skLineSegment(sk0, "c3", { "start" : vector(-23.933013, 179.248293) * millimeter, "end" : vector(-37.108356, 110.864865) * millimeter });
    skArc(sk0, "c4", { "start" : vector(-37.108356, 110.864865) * millimeter, "mid" : vector(-43.570148, 106.02715) * millimeter, "end" : vector(-49, 112) * millimeter });
    skArc(sk0, "c5", { "start" : vector(-49, 112) * millimeter, "mid" : vector(-48.97285, 112.570148) * millimeter, "end" : vector(-48.891644, 113.135135) * millimeter });
    skLineSegment(sk0, "c6", { "start" : vector(-48.891644, 113.135135) * millimeter, "end" : vector(-35.7163, 181.518564) * millimeter });
    skArc(sk0, "c7", { "start" : vector(-35.7163, 181.518564) * millimeter, "mid" : vector(-35.663978, 182.19164) * millimeter, "end" : vector(-35.763486, 182.859374) * millimeter });
    skArc(sk0, "c8", { "start" : vector(-35.763486, 182.859374) * millimeter, "mid" : vector(-35.94062, 183.753773) * millimeter, "end" : vector(-36, 184.663608) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 16 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, -11.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk1, "c0", { "start" : vector(-45.7, 112) * millimeter, "mid" : vector(-43, 114.7) * millimeter, "end" : vector(-40.3, 112) * millimeter });
    skArc(sk1, "c1", { "start" : vector(-40.3, 112) * millimeter, "mid" : vector(-43, 109.3) * millimeter, "end" : vector(-45.7, 112) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 18 * millimeter });
    opBoolean(context, id + "bo1", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex1", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, -11.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk2, "c0", { "start" : vector(-31.7, 184.663608) * millimeter, "mid" : vector(-29, 187.363608) * millimeter, "end" : vector(-26.3, 184.663608) * millimeter });
    skArc(sk2, "c1", { "start" : vector(-26.3, 184.663608) * millimeter, "mid" : vector(-29, 181.963608) * millimeter, "end" : vector(-31.7, 184.663608) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 18 * millimeter });
    opBoolean(context, id + "bo2", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex2", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    });

annotation { "Feature Type Name" : "Gripper idlerR" }
export const gripper_idlerR = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, -10.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk0, "c0", { "start" : vector(22, 184.663608) * millimeter, "mid" : vector(29, 191.663608) * millimeter, "end" : vector(36, 184.663608) * millimeter });
    skArc(sk0, "c1", { "start" : vector(36, 184.663608) * millimeter, "mid" : vector(35.94062, 183.753773) * millimeter, "end" : vector(35.763486, 182.859374) * millimeter });
    skArc(sk0, "c2", { "start" : vector(35.763486, 182.859374) * millimeter, "mid" : vector(35.663978, 182.19164) * millimeter, "end" : vector(35.7163, 181.518564) * millimeter });
    skLineSegment(sk0, "c3", { "start" : vector(35.7163, 181.518564) * millimeter, "end" : vector(48.891644, 113.135135) * millimeter });
    skArc(sk0, "c4", { "start" : vector(48.891644, 113.135135) * millimeter, "mid" : vector(48.97285, 112.570148) * millimeter, "end" : vector(49, 112) * millimeter });
    skArc(sk0, "c5", { "start" : vector(49, 112) * millimeter, "mid" : vector(43.570148, 106.02715) * millimeter, "end" : vector(37.108356, 110.864865) * millimeter });
    skLineSegment(sk0, "c6", { "start" : vector(37.108356, 110.864865) * millimeter, "end" : vector(23.933013, 179.248293) * millimeter });
    skArc(sk0, "c7", { "start" : vector(23.933013, 179.248293) * millimeter, "mid" : vector(23.731511, 179.892628) * millimeter, "end" : vector(23.391033, 180.475591) * millimeter });
    skArc(sk0, "c8", { "start" : vector(23.391033, 180.475591) * millimeter, "mid" : vector(22.356854, 182.457114) * millimeter, "end" : vector(22, 184.663608) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 16 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, -11.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk1, "c0", { "start" : vector(40.3, 112) * millimeter, "mid" : vector(43, 114.7) * millimeter, "end" : vector(45.7, 112) * millimeter });
    skArc(sk1, "c1", { "start" : vector(45.7, 112) * millimeter, "mid" : vector(43, 109.3) * millimeter, "end" : vector(40.3, 112) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 18 * millimeter });
    opBoolean(context, id + "bo1", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex1", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, -11.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk2, "c0", { "start" : vector(26.3, 184.663608) * millimeter, "mid" : vector(29, 187.363608) * millimeter, "end" : vector(31.7, 184.663608) * millimeter });
    skArc(sk2, "c1", { "start" : vector(31.7, 184.663608) * millimeter, "mid" : vector(29, 181.963608) * millimeter, "end" : vector(26.3, 184.663608) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 18 * millimeter });
    opBoolean(context, id + "bo2", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex2", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    });

annotation { "Feature Type Name" : "Gripper linkL" }
export const gripper_linkL = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, 5.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk0, "c0", { "start" : vector(-15.187957, 85.134297) * millimeter, "end" : vector(-39.16688, 101.444148) * millimeter });
    skArc(sk0, "c1", { "start" : vector(-39.16688, 101.444148) * millimeter, "mid" : vector(-42.913898, 102.221655) * millimeter, "end" : vector(-46.11322, 100.121894) * millimeter });
    skArc(sk0, "c2", { "start" : vector(-46.11322, 100.121894) * millimeter, "mid" : vector(-46.890728, 96.374876) * millimeter, "end" : vector(-44.790966, 93.175554) * millimeter });
    skLineSegment(sk0, "c3", { "start" : vector(-44.790966, 93.175554) * millimeter, "end" : vector(-20.812043, 76.865703) * millimeter });
    skArc(sk0, "c4", { "start" : vector(-20.812043, 76.865703) * millimeter, "mid" : vector(-17.065025, 76.088196) * millimeter, "end" : vector(-13.865703, 78.187957) * millimeter });
    skArc(sk0, "c5", { "start" : vector(-13.865703, 78.187957) * millimeter, "mid" : vector(-13.088196, 81.934975) * millimeter, "end" : vector(-15.187957, 85.134297) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 5 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, 4.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk1, "c0", { "start" : vector(-20.7, 81) * millimeter, "mid" : vector(-18, 83.7) * millimeter, "end" : vector(-15.3, 81) * millimeter });
    skArc(sk1, "c1", { "start" : vector(-15.3, 81) * millimeter, "mid" : vector(-18, 78.3) * millimeter, "end" : vector(-20.7, 81) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 7 * millimeter });
    opBoolean(context, id + "bo1", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex1", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, 4.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk2, "c0", { "start" : vector(-44.678923, 97.309851) * millimeter, "mid" : vector(-41.978923, 100.009851) * millimeter, "end" : vector(-39.278923, 97.309851) * millimeter });
    skArc(sk2, "c1", { "start" : vector(-39.278923, 97.309851) * millimeter, "mid" : vector(-41.978923, 94.609851) * millimeter, "end" : vector(-44.678923, 97.309851) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 7 * millimeter });
    opBoolean(context, id + "bo2", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex2", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    });

annotation { "Feature Type Name" : "Gripper linkR" }
export const gripper_linkR = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, 5.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk0, "c0", { "start" : vector(20.812043, 76.865703) * millimeter, "end" : vector(44.790966, 93.175554) * millimeter });
    skArc(sk0, "c1", { "start" : vector(44.790966, 93.175554) * millimeter, "mid" : vector(46.890728, 96.374876) * millimeter, "end" : vector(46.11322, 100.121894) * millimeter });
    skArc(sk0, "c2", { "start" : vector(46.11322, 100.121894) * millimeter, "mid" : vector(42.913898, 102.221655) * millimeter, "end" : vector(39.16688, 101.444148) * millimeter });
    skLineSegment(sk0, "c3", { "start" : vector(39.16688, 101.444148) * millimeter, "end" : vector(15.187957, 85.134297) * millimeter });
    skArc(sk0, "c4", { "start" : vector(15.187957, 85.134297) * millimeter, "mid" : vector(13.088196, 81.934975) * millimeter, "end" : vector(13.865703, 78.187957) * millimeter });
    skArc(sk0, "c5", { "start" : vector(13.865703, 78.187957) * millimeter, "mid" : vector(17.065025, 76.088196) * millimeter, "end" : vector(20.812043, 76.865703) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 5 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, 4.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk1, "c0", { "start" : vector(15.3, 81) * millimeter, "mid" : vector(18, 83.7) * millimeter, "end" : vector(20.7, 81) * millimeter });
    skArc(sk1, "c1", { "start" : vector(20.7, 81) * millimeter, "mid" : vector(18, 78.3) * millimeter, "end" : vector(15.3, 81) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 7 * millimeter });
    opBoolean(context, id + "bo1", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex1", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, 4.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk2, "c0", { "start" : vector(39.278923, 97.309851) * millimeter, "mid" : vector(41.978923, 100.009851) * millimeter, "end" : vector(44.678923, 97.309851) * millimeter });
    skArc(sk2, "c1", { "start" : vector(44.678923, 97.309851) * millimeter, "mid" : vector(41.978923, 94.609851) * millimeter, "end" : vector(39.278923, 97.309851) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 7 * millimeter });
    opBoolean(context, id + "bo2", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex2", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    });

annotation { "Feature Type Name" : "Gripper fingerL" }
export const gripper_fingerL = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, -17, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk0, "c0", { "start" : vector(-32, 176.663608) * millimeter, "end" : vector(-5.05, 176.663608) * millimeter });
    skArc(sk0, "c1", { "start" : vector(-5.05, 176.663608) * millimeter, "mid" : vector(-2.221573, 177.835181) * millimeter, "end" : vector(-1.05, 180.663608) * millimeter });
    skLineSegment(sk0, "c2", { "start" : vector(-1.05, 180.663608) * millimeter, "end" : vector(-1.05, 194.663608) * millimeter });
    skArc(sk0, "c3", { "start" : vector(-1.05, 194.663608) * millimeter, "mid" : vector(-2.221573, 197.492036) * millimeter, "end" : vector(-5.05, 198.663608) * millimeter });
    skLineSegment(sk0, "c4", { "start" : vector(-5.05, 198.663608) * millimeter, "end" : vector(-32, 198.663608) * millimeter });
    skArc(sk0, "c5", { "start" : vector(-32, 198.663608) * millimeter, "mid" : vector(-34.828427, 197.492036) * millimeter, "end" : vector(-36, 194.663608) * millimeter });
    skLineSegment(sk0, "c6", { "start" : vector(-36, 194.663608) * millimeter, "end" : vector(-36, 180.663608) * millimeter });
    skArc(sk0, "c7", { "start" : vector(-36, 180.663608) * millimeter, "mid" : vector(-34.828427, 177.835181) * millimeter, "end" : vector(-32, 176.663608) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 6 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, 6, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk1, "c0", { "start" : vector(-32, 176.663608) * millimeter, "end" : vector(-5.05, 176.663608) * millimeter });
    skArc(sk1, "c1", { "start" : vector(-5.05, 176.663608) * millimeter, "mid" : vector(-2.221573, 177.835181) * millimeter, "end" : vector(-1.05, 180.663608) * millimeter });
    skLineSegment(sk1, "c2", { "start" : vector(-1.05, 180.663608) * millimeter, "end" : vector(-1.05, 194.663608) * millimeter });
    skArc(sk1, "c3", { "start" : vector(-1.05, 194.663608) * millimeter, "mid" : vector(-2.221573, 197.492036) * millimeter, "end" : vector(-5.05, 198.663608) * millimeter });
    skLineSegment(sk1, "c4", { "start" : vector(-5.05, 198.663608) * millimeter, "end" : vector(-32, 198.663608) * millimeter });
    skArc(sk1, "c5", { "start" : vector(-32, 198.663608) * millimeter, "mid" : vector(-34.828427, 197.492036) * millimeter, "end" : vector(-36, 194.663608) * millimeter });
    skLineSegment(sk1, "c6", { "start" : vector(-36, 194.663608) * millimeter, "end" : vector(-36, 180.663608) * millimeter });
    skArc(sk1, "c7", { "start" : vector(-36, 180.663608) * millimeter, "mid" : vector(-34.828427, 177.835181) * millimeter, "end" : vector(-32, 176.663608) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 6 * millimeter });
    opBoolean(context, id + "bo1", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex1", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, -17, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk2, "c0", { "start" : vector(-1.05, 192.663608) * millimeter, "end" : vector(-36, 192.663608) * millimeter });
    skLineSegment(sk2, "c1", { "start" : vector(-36, 192.663608) * millimeter, "end" : vector(-36, 198.663608) * millimeter });
    skLineSegment(sk2, "c2", { "start" : vector(-36, 198.663608) * millimeter, "end" : vector(-1.05, 198.663608) * millimeter });
    skLineSegment(sk2, "c3", { "start" : vector(-1.05, 198.663608) * millimeter, "end" : vector(-1.05, 192.663608) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 29 * millimeter });
    opBoolean(context, id + "bo2", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex2", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk3 = newSketchOnPlane(context, id + "sk3", {
            "sketchPlane" : plane(vector(0, -9.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk3, "c0", { "start" : vector(-36, 198.663608) * millimeter, "end" : vector(-15.688611, 212.824054) * millimeter });
    skArc(sk3, "c1", { "start" : vector(-15.688611, 212.824054) * millimeter, "mid" : vector(-13.570744, 215.004549) * millimeter, "end" : vector(-12.419182, 217.817701) * millimeter });
    skLineSegment(sk3, "c2", { "start" : vector(-12.419182, 217.817701) * millimeter, "end" : vector(-11.05, 224.663608) * millimeter });
    skLineSegment(sk3, "c3", { "start" : vector(-11.05, 224.663608) * millimeter, "end" : vector(-6.488578, 239.260158) * millimeter });
    skArc(sk3, "c4", { "start" : vector(-6.488578, 239.260158) * millimeter, "mid" : vector(-5.764291, 240.27499) * millimeter, "end" : vector(-4.579618, 240.663608) * millimeter });
    skLineSegment(sk3, "c5", { "start" : vector(-4.579618, 240.663608) * millimeter, "end" : vector(-3.05, 240.663608) * millimeter });
    skArc(sk3, "c6", { "start" : vector(-3.05, 240.663608) * millimeter, "mid" : vector(-1.635786, 240.077822) * millimeter, "end" : vector(-1.05, 238.663608) * millimeter });
    skLineSegment(sk3, "c7", { "start" : vector(-1.05, 238.663608) * millimeter, "end" : vector(-1.05, 192.663608) * millimeter });
    skLineSegment(sk3, "c8", { "start" : vector(-1.05, 192.663608) * millimeter, "end" : vector(-36, 192.663608) * millimeter });
    skLineSegment(sk3, "c9", { "start" : vector(-36, 192.663608) * millimeter, "end" : vector(-36, 198.663608) * millimeter });
    skSolve(sk3);
    opExtrude(context, id + "ex3", {
            "entities" : qSketchRegion(id + "sk3"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 14 * millimeter });
    opBoolean(context, id + "bo3", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex3", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk4 = newSketchOnPlane(context, id + "sk4", {
            "sketchPlane" : plane(vector(-13.05, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0)) });
    skLineSegment(sk4, "c0", { "start" : vector(4, 198.163608) * millimeter, "end" : vector(12, 198.163608) * millimeter });
    skLineSegment(sk4, "c1", { "start" : vector(12, 198.163608) * millimeter, "end" : vector(4, 205.663608) * millimeter });
    skLineSegment(sk4, "c2", { "start" : vector(4, 205.663608) * millimeter, "end" : vector(4, 198.163608) * millimeter });
    skSolve(sk4);
    opExtrude(context, id + "ex4", {
            "entities" : qSketchRegion(id + "sk4"),
            "direction" : vector(1, 0, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 12 * millimeter });
    opBoolean(context, id + "bo4", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex4", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk5 = newSketchOnPlane(context, id + "sk5", {
            "sketchPlane" : plane(vector(-13.05, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0)) });
    skLineSegment(sk5, "c0", { "start" : vector(-9, 198.163608) * millimeter, "end" : vector(-17, 198.163608) * millimeter });
    skLineSegment(sk5, "c1", { "start" : vector(-17, 198.163608) * millimeter, "end" : vector(-9, 205.663608) * millimeter });
    skLineSegment(sk5, "c2", { "start" : vector(-9, 205.663608) * millimeter, "end" : vector(-9, 198.163608) * millimeter });
    skSolve(sk5);
    opExtrude(context, id + "ex5", {
            "entities" : qSketchRegion(id + "sk5"),
            "direction" : vector(1, 0, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 12 * millimeter });
    opBoolean(context, id + "bo5", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex5", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk6 = newSketchOnPlane(context, id + "sk6", {
            "sketchPlane" : plane(vector(0, -18, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk6, "c0", { "start" : vector(-11.7, 184.663608) * millimeter, "mid" : vector(-9, 187.363608) * millimeter, "end" : vector(-6.3, 184.663608) * millimeter });
    skArc(sk6, "c1", { "start" : vector(-6.3, 184.663608) * millimeter, "mid" : vector(-9, 181.963608) * millimeter, "end" : vector(-11.7, 184.663608) * millimeter });
    skSolve(sk6);
    opExtrude(context, id + "ex6", {
            "entities" : qSketchRegion(id + "sk6"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 31 * millimeter });
    opBoolean(context, id + "bo6", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex6", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk7 = newSketchOnPlane(context, id + "sk7", {
            "sketchPlane" : plane(vector(0, -18, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk7, "c0", { "start" : vector(-31.7, 184.663608) * millimeter, "mid" : vector(-29, 187.363608) * millimeter, "end" : vector(-26.3, 184.663608) * millimeter });
    skArc(sk7, "c1", { "start" : vector(-26.3, 184.663608) * millimeter, "mid" : vector(-29, 181.963608) * millimeter, "end" : vector(-31.7, 184.663608) * millimeter });
    skSolve(sk7);
    opExtrude(context, id + "ex7", {
            "entities" : qSketchRegion(id + "sk7"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 31 * millimeter });
    opBoolean(context, id + "bo7", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex7", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk8 = newSketchOnPlane(context, id + "sk8", {
            "sketchPlane" : plane(vector(0, -10.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk8, "c0", { "start" : vector(-3.05, 216.663608) * millimeter, "end" : vector(-1.05, 216.663608) * millimeter });
    skLineSegment(sk8, "c1", { "start" : vector(-1.05, 216.663608) * millimeter, "end" : vector(-1.05, 236.663608) * millimeter });
    skLineSegment(sk8, "c2", { "start" : vector(-1.05, 236.663608) * millimeter, "end" : vector(-3.05, 236.663608) * millimeter });
    skLineSegment(sk8, "c3", { "start" : vector(-3.05, 236.663608) * millimeter, "end" : vector(-3.05, 216.663608) * millimeter });
    skSolve(sk8);
    opExtrude(context, id + "ex8", {
            "entities" : qSketchRegion(id + "sk8"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 16 * millimeter });
    opBoolean(context, id + "bo8", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex8", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk9 = newSketchOnPlane(context, id + "sk9", {
            "sketchPlane" : plane(vector(0, -10.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk9, "c0", { "start" : vector(-1.05, 205.663608) * millimeter, "end" : vector(2.95, 209.663608) * millimeter });
    skLineSegment(sk9, "c1", { "start" : vector(2.95, 209.663608) * millimeter, "end" : vector(-1.05, 213.663608) * millimeter });
    skLineSegment(sk9, "c2", { "start" : vector(-1.05, 213.663608) * millimeter, "end" : vector(-5.05, 209.663608) * millimeter });
    skLineSegment(sk9, "c3", { "start" : vector(-5.05, 209.663608) * millimeter, "end" : vector(-1.05, 205.663608) * millimeter });
    skSolve(sk9);
    opExtrude(context, id + "ex9", {
            "entities" : qSketchRegion(id + "sk9"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 16 * millimeter });
    opBoolean(context, id + "bo9", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex9", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    });

annotation { "Feature Type Name" : "Gripper fingerR" }
export const gripper_fingerR = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, -17, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk0, "c0", { "start" : vector(5.05, 176.663608) * millimeter, "end" : vector(32, 176.663608) * millimeter });
    skArc(sk0, "c1", { "start" : vector(32, 176.663608) * millimeter, "mid" : vector(34.828427, 177.835181) * millimeter, "end" : vector(36, 180.663608) * millimeter });
    skLineSegment(sk0, "c2", { "start" : vector(36, 180.663608) * millimeter, "end" : vector(36, 194.663608) * millimeter });
    skArc(sk0, "c3", { "start" : vector(36, 194.663608) * millimeter, "mid" : vector(34.828427, 197.492036) * millimeter, "end" : vector(32, 198.663608) * millimeter });
    skLineSegment(sk0, "c4", { "start" : vector(32, 198.663608) * millimeter, "end" : vector(5.05, 198.663608) * millimeter });
    skArc(sk0, "c5", { "start" : vector(5.05, 198.663608) * millimeter, "mid" : vector(2.221573, 197.492036) * millimeter, "end" : vector(1.05, 194.663608) * millimeter });
    skLineSegment(sk0, "c6", { "start" : vector(1.05, 194.663608) * millimeter, "end" : vector(1.05, 180.663608) * millimeter });
    skArc(sk0, "c7", { "start" : vector(1.05, 180.663608) * millimeter, "mid" : vector(2.221573, 177.835181) * millimeter, "end" : vector(5.05, 176.663608) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 6 * millimeter });

    var sk1 = newSketchOnPlane(context, id + "sk1", {
            "sketchPlane" : plane(vector(0, 6, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk1, "c0", { "start" : vector(5.05, 176.663608) * millimeter, "end" : vector(32, 176.663608) * millimeter });
    skArc(sk1, "c1", { "start" : vector(32, 176.663608) * millimeter, "mid" : vector(34.828427, 177.835181) * millimeter, "end" : vector(36, 180.663608) * millimeter });
    skLineSegment(sk1, "c2", { "start" : vector(36, 180.663608) * millimeter, "end" : vector(36, 194.663608) * millimeter });
    skArc(sk1, "c3", { "start" : vector(36, 194.663608) * millimeter, "mid" : vector(34.828427, 197.492036) * millimeter, "end" : vector(32, 198.663608) * millimeter });
    skLineSegment(sk1, "c4", { "start" : vector(32, 198.663608) * millimeter, "end" : vector(5.05, 198.663608) * millimeter });
    skArc(sk1, "c5", { "start" : vector(5.05, 198.663608) * millimeter, "mid" : vector(2.221573, 197.492036) * millimeter, "end" : vector(1.05, 194.663608) * millimeter });
    skLineSegment(sk1, "c6", { "start" : vector(1.05, 194.663608) * millimeter, "end" : vector(1.05, 180.663608) * millimeter });
    skArc(sk1, "c7", { "start" : vector(1.05, 180.663608) * millimeter, "mid" : vector(2.221573, 177.835181) * millimeter, "end" : vector(5.05, 176.663608) * millimeter });
    skSolve(sk1);
    opExtrude(context, id + "ex1", {
            "entities" : qSketchRegion(id + "sk1"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 6 * millimeter });
    opBoolean(context, id + "bo1", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex1", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk2 = newSketchOnPlane(context, id + "sk2", {
            "sketchPlane" : plane(vector(0, -17, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk2, "c0", { "start" : vector(1.05, 192.663608) * millimeter, "end" : vector(36, 192.663608) * millimeter });
    skLineSegment(sk2, "c1", { "start" : vector(36, 192.663608) * millimeter, "end" : vector(36, 198.663608) * millimeter });
    skLineSegment(sk2, "c2", { "start" : vector(36, 198.663608) * millimeter, "end" : vector(1.05, 198.663608) * millimeter });
    skLineSegment(sk2, "c3", { "start" : vector(1.05, 198.663608) * millimeter, "end" : vector(1.05, 192.663608) * millimeter });
    skSolve(sk2);
    opExtrude(context, id + "ex2", {
            "entities" : qSketchRegion(id + "sk2"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 29 * millimeter });
    opBoolean(context, id + "bo2", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex2", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk3 = newSketchOnPlane(context, id + "sk3", {
            "sketchPlane" : plane(vector(0, -9.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk3, "c0", { "start" : vector(36, 198.663608) * millimeter, "end" : vector(15.688611, 212.824054) * millimeter });
    skArc(sk3, "c1", { "start" : vector(15.688611, 212.824054) * millimeter, "mid" : vector(13.570744, 215.004549) * millimeter, "end" : vector(12.419182, 217.817701) * millimeter });
    skLineSegment(sk3, "c2", { "start" : vector(12.419182, 217.817701) * millimeter, "end" : vector(11.05, 224.663608) * millimeter });
    skLineSegment(sk3, "c3", { "start" : vector(11.05, 224.663608) * millimeter, "end" : vector(6.488578, 239.260158) * millimeter });
    skArc(sk3, "c4", { "start" : vector(6.488578, 239.260158) * millimeter, "mid" : vector(5.764291, 240.27499) * millimeter, "end" : vector(4.579618, 240.663608) * millimeter });
    skLineSegment(sk3, "c5", { "start" : vector(4.579618, 240.663608) * millimeter, "end" : vector(3.05, 240.663608) * millimeter });
    skArc(sk3, "c6", { "start" : vector(3.05, 240.663608) * millimeter, "mid" : vector(1.635786, 240.077822) * millimeter, "end" : vector(1.05, 238.663608) * millimeter });
    skLineSegment(sk3, "c7", { "start" : vector(1.05, 238.663608) * millimeter, "end" : vector(1.05, 192.663608) * millimeter });
    skLineSegment(sk3, "c8", { "start" : vector(1.05, 192.663608) * millimeter, "end" : vector(36, 192.663608) * millimeter });
    skLineSegment(sk3, "c9", { "start" : vector(36, 192.663608) * millimeter, "end" : vector(36, 198.663608) * millimeter });
    skSolve(sk3);
    opExtrude(context, id + "ex3", {
            "entities" : qSketchRegion(id + "sk3"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 14 * millimeter });
    opBoolean(context, id + "bo3", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex3", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk4 = newSketchOnPlane(context, id + "sk4", {
            "sketchPlane" : plane(vector(1.05, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0)) });
    skLineSegment(sk4, "c0", { "start" : vector(4, 198.163608) * millimeter, "end" : vector(12, 198.163608) * millimeter });
    skLineSegment(sk4, "c1", { "start" : vector(12, 198.163608) * millimeter, "end" : vector(4, 205.663608) * millimeter });
    skLineSegment(sk4, "c2", { "start" : vector(4, 205.663608) * millimeter, "end" : vector(4, 198.163608) * millimeter });
    skSolve(sk4);
    opExtrude(context, id + "ex4", {
            "entities" : qSketchRegion(id + "sk4"),
            "direction" : vector(1, 0, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 12 * millimeter });
    opBoolean(context, id + "bo4", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex4", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk5 = newSketchOnPlane(context, id + "sk5", {
            "sketchPlane" : plane(vector(1.05, 0, 0) * millimeter, vector(1, 0, 0), vector(0, 1, 0)) });
    skLineSegment(sk5, "c0", { "start" : vector(-9, 198.163608) * millimeter, "end" : vector(-17, 198.163608) * millimeter });
    skLineSegment(sk5, "c1", { "start" : vector(-17, 198.163608) * millimeter, "end" : vector(-9, 205.663608) * millimeter });
    skLineSegment(sk5, "c2", { "start" : vector(-9, 205.663608) * millimeter, "end" : vector(-9, 198.163608) * millimeter });
    skSolve(sk5);
    opExtrude(context, id + "ex5", {
            "entities" : qSketchRegion(id + "sk5"),
            "direction" : vector(1, 0, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 12 * millimeter });
    opBoolean(context, id + "bo5", { "tools" : qUnion([qCreatedBy(id + "ex0", EntityType.BODY), qCreatedBy(id + "ex5", EntityType.BODY)]),
            "operationType" : BooleanOperationType.UNION });

    var sk6 = newSketchOnPlane(context, id + "sk6", {
            "sketchPlane" : plane(vector(0, -18, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk6, "c0", { "start" : vector(6.3, 184.663608) * millimeter, "mid" : vector(9, 187.363608) * millimeter, "end" : vector(11.7, 184.663608) * millimeter });
    skArc(sk6, "c1", { "start" : vector(11.7, 184.663608) * millimeter, "mid" : vector(9, 181.963608) * millimeter, "end" : vector(6.3, 184.663608) * millimeter });
    skSolve(sk6);
    opExtrude(context, id + "ex6", {
            "entities" : qSketchRegion(id + "sk6"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 31 * millimeter });
    opBoolean(context, id + "bo6", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex6", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk7 = newSketchOnPlane(context, id + "sk7", {
            "sketchPlane" : plane(vector(0, -18, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skArc(sk7, "c0", { "start" : vector(26.3, 184.663608) * millimeter, "mid" : vector(29, 187.363608) * millimeter, "end" : vector(31.7, 184.663608) * millimeter });
    skArc(sk7, "c1", { "start" : vector(31.7, 184.663608) * millimeter, "mid" : vector(29, 181.963608) * millimeter, "end" : vector(26.3, 184.663608) * millimeter });
    skSolve(sk7);
    opExtrude(context, id + "ex7", {
            "entities" : qSketchRegion(id + "sk7"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 31 * millimeter });
    opBoolean(context, id + "bo7", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex7", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk8 = newSketchOnPlane(context, id + "sk8", {
            "sketchPlane" : plane(vector(0, -10.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk8, "c0", { "start" : vector(1.05, 216.663608) * millimeter, "end" : vector(3.05, 216.663608) * millimeter });
    skLineSegment(sk8, "c1", { "start" : vector(3.05, 216.663608) * millimeter, "end" : vector(3.05, 236.663608) * millimeter });
    skLineSegment(sk8, "c2", { "start" : vector(3.05, 236.663608) * millimeter, "end" : vector(1.05, 236.663608) * millimeter });
    skLineSegment(sk8, "c3", { "start" : vector(1.05, 236.663608) * millimeter, "end" : vector(1.05, 216.663608) * millimeter });
    skSolve(sk8);
    opExtrude(context, id + "ex8", {
            "entities" : qSketchRegion(id + "sk8"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 16 * millimeter });
    opBoolean(context, id + "bo8", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex8", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    var sk9 = newSketchOnPlane(context, id + "sk9", {
            "sketchPlane" : plane(vector(0, -10.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk9, "c0", { "start" : vector(1.05, 205.663608) * millimeter, "end" : vector(5.05, 209.663608) * millimeter });
    skLineSegment(sk9, "c1", { "start" : vector(5.05, 209.663608) * millimeter, "end" : vector(1.05, 213.663608) * millimeter });
    skLineSegment(sk9, "c2", { "start" : vector(1.05, 213.663608) * millimeter, "end" : vector(-2.95, 209.663608) * millimeter });
    skLineSegment(sk9, "c3", { "start" : vector(-2.95, 209.663608) * millimeter, "end" : vector(1.05, 205.663608) * millimeter });
    skSolve(sk9);
    opExtrude(context, id + "ex9", {
            "entities" : qSketchRegion(id + "sk9"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 16 * millimeter });
    opBoolean(context, id + "bo9", { "targets" : qCreatedBy(id + "ex0", EntityType.BODY), "tools" : qCreatedBy(id + "ex9", EntityType.BODY),
            "operationType" : BooleanOperationType.SUBTRACTION });

    });

annotation { "Feature Type Name" : "Gripper padL" }
export const gripper_padL = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, -9.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk0, "c0", { "start" : vector(-3.05, 216.663608) * millimeter, "end" : vector(-0.05, 216.663608) * millimeter });
    skLineSegment(sk0, "c1", { "start" : vector(-0.05, 216.663608) * millimeter, "end" : vector(-0.05, 236.663608) * millimeter });
    skLineSegment(sk0, "c2", { "start" : vector(-0.05, 236.663608) * millimeter, "end" : vector(-3.05, 236.663608) * millimeter });
    skLineSegment(sk0, "c3", { "start" : vector(-3.05, 236.663608) * millimeter, "end" : vector(-3.05, 216.663608) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 14 * millimeter });

    });

annotation { "Feature Type Name" : "Gripper padR" }
export const gripper_padR = defineFeature(function(context is Context, id is Id, definition is map)
    precondition { }
    {
    var sk0 = newSketchOnPlane(context, id + "sk0", {
            "sketchPlane" : plane(vector(0, -9.5, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0)) });
    skLineSegment(sk0, "c0", { "start" : vector(0.05, 216.663608) * millimeter, "end" : vector(3.05, 216.663608) * millimeter });
    skLineSegment(sk0, "c1", { "start" : vector(3.05, 216.663608) * millimeter, "end" : vector(3.05, 236.663608) * millimeter });
    skLineSegment(sk0, "c2", { "start" : vector(3.05, 236.663608) * millimeter, "end" : vector(0.05, 236.663608) * millimeter });
    skLineSegment(sk0, "c3", { "start" : vector(0.05, 236.663608) * millimeter, "end" : vector(0.05, 216.663608) * millimeter });
    skSolve(sk0);
    opExtrude(context, id + "ex0", {
            "entities" : qSketchRegion(id + "sk0"),
            "direction" : vector(0, 1, 0),
            "endBound" : BoundingType.BLIND,
            "endDepth" : 14 * millimeter });

    });
