# That Open drawings integration — Linkoteq 3D Model

Status: implementation branch, NOT released. No claim of working DXF export until end-to-end tests pass.

## Goal
Reuse That Open drawing modules for automatic structural general-arrangement drawings from the existing model: floor framing/column plans, elevations, sections, and DXF. Preserve Structural Core v0.6.0 and current editing features. No FreeCAD, Revit API, or Python service dependency.

## Upstream modules to evaluate
- `ThatOpen/engine_components/packages/core/src/fragments/EdgeProjector`: orthographic edge extraction and visibility.
- `ThatOpen/engine_components/packages/core/src/drawings/TechnicalDrawings`: drawing view orchestration.
- `ThatOpen/engine_components/packages/core/src/drawings/DxfManager`: DXF serialization and drawing metadata.
- Validate actual exports, licenses, and versions against installed `@thatopen/components@3.4.8`, `@thatopen/fragments@3.4.7` before imports or upgrades. Presence in upstream main does NOT imply presence in installed releases.

## Integration constraints
1. Read the native 3D Model geometry/structural IDs; determine whether it is Fragments-based or Three.js objects before choosing adapter.
2. Create an adapter without modifying Core schemas; preserve member IDs, section names, levels, grid references, units, and coordinates.
3. Produce plan, elevation and section views; map view primitives to DXF layers (GRID, COLUMN, BEAM, BRACE, SLAB, DIM, TEXT).
4. Add Drawings menu inside the existing editor. Unimplemented actions visible but disabled; enable only after successful end-to-end test.
5. Keep exported DXF editable; validate layer names, scaling, units, hidden edges, and round-trip in an independent DXF viewer.
6. Avoid introducing a second 3D rendering engine, breaking the existing editor, or changing Core v0.6.0.
7. Add automated projection, units, and regression tests using a deterministic multi-level frame fixture.

## Acceptance gates
- A real Linkoteq frame generates one floor plan, one frame elevation, one section and a valid DXF.
- Dimensions and grid spacing match the source model in model units.
- IDs and section labels remain traceable; empty/unsupported models show an explicit error.
- Existing editing/import tests and TypeScript checks pass.
- No merge or deployment until explicit authorization.
