# shAIper Roadmap

## Product definition

A mesh-agnostic Second Life shape assistant. Users provide a target image, their avatar images, and current shape slider values. The application learns the rendered effect of sliders for that avatar and returns target and acceptable value ranges.

## Milestone 0: Foundation

- [x] Establish React + TypeScript + Vite application.
- [x] Create image intake for target and avatar front/side/back views.
- [x] Create range-based slider profile and JSON import/export.
- [x] Import Second Life Appearance-to-XML exports.
- [x] Read standard shape controls from the official viewer parameter catalogue.
- [x] Use modern `u8` values and support legacy value conversion.
- [ ] Verify importer against real exports from Second Life Viewer and Firestorm.
- [ ] Add persistent profile storage and explicit reset/replace behaviour.

## Milestone 1: Desktop application

- [x] Add a standalone Tauri desktop window.
- [x] Add Windows installer packaging through GitHub Actions.
- [x] Add signed update checks on application startup.
- [ ] Complete first signed release after the repository updater secret is configured.
- [ ] Verify installation and update behaviour on Windows.

## Milestone 2: Visual measurement

- [ ] Add consistent image normalisation and pose/view validation.
- [ ] Extract body landmarks and silhouette measurements from front and side views.
- [ ] Store normalised ratios, not raw pixel distances.
- [ ] Show measurement overlays so users can correct bad landmarks.
- [ ] Identify occlusion, perspective and clothing limitations.

## Milestone 3: Per-avatar calibration

- [ ] Capture a baseline: slider values + standardised avatar views.
- [ ] Capture controlled changes: one slider at a time, known delta, same camera and pose.
- [ ] Estimate each slider's visual response and uncertainty interval.
- [ ] Detect coupled sliders and non-linear responses.
- [ ] Persist calibration profiles locally and version them by viewer/body setup without hard-coding a mesh dependency.

## Milestone 4: Range-based matching

- [ ] Convert target and current images into comparable proportion measurements.
- [ ] Optimise slider combinations against measured per-avatar responses.
- [ ] Return a target range and a wider acceptable range for each relevant slider.
- [ ] Explain trade-offs and sliders that cannot be inferred from available views.
- [ ] Never claim an exact match when the input is underdetermined.

## Milestone 5: Usability and export

- [ ] Import/export verified Second Life shape formats.
- [ ] Export proposed values in a usable format.
- [ ] Add before/after visual comparison and iteration history.
- [ ] Add calibration quality checks and reproducible test fixtures.

## Data provenance

The standard slider catalogue is derived from Linden Lab's official viewer definition:
`indra/newview/character/avatar_lad.xml` in https://github.com/secondlife/viewer.

The XML importer follows the documented archetype structure and `u8` slider representation described at https://wiki.secondlife.com/wiki/Mesh/Avatar_Shape_XML_Format.

## Non-negotiable engineering rules

- Do not invent slider names, parameter IDs, or visual effects.
- Do not assume one mesh body or viewer rendering.
- Keep image processing local by default.
- Keep current values separate from recommended ranges.
- Preserve user-entered values and calibration history.
