# shAIper Roadmap

## Product definition

A mesh-agnostic Second Life shape assistant. Users provide a target image, their avatar images, and current shape slider values. The application learns the rendered effect of sliders for that avatar and returns target and acceptable value ranges.

## Milestone 0: Foundation (current)

- [x] Establish React + TypeScript + Vite application.
- [x] Create image intake for target and avatar front/side/back views.
- [x] Create editable slider profile and JSON import/export.
- [x] Model recommendations as ranges.
- [x] Make the unimplemented analysis boundary explicit.
- [ ] Verify and complete the official Second Life shape parameter catalogue.
- [ ] Define a robust importer for actual viewer shape exports.

## Milestone 1: Visual measurement

- [ ] Add consistent image normalisation and pose/view validation.
- [ ] Extract body landmarks and silhouette measurements from front and side views.
- [ ] Store normalised ratios, not raw pixel distances.
- [ ] Show measurement overlays so users can correct bad landmarks.
- [ ] Identify occlusion, perspective and clothing limitations.

## Milestone 2: Per-avatar calibration

- [ ] Capture a baseline: slider values + standardised avatar views.
- [ ] Capture controlled changes: one slider at a time, known delta, same camera and pose.
- [ ] Estimate each slider's visual response and uncertainty interval.
- [ ] Detect coupled sliders and non-linear responses.
- [ ] Persist calibration profiles locally and version them by viewer/body setup without hard-coding a mesh dependency.

## Milestone 3: Range-based matching

- [ ] Convert target and current images into comparable proportion measurements.
- [ ] Optimise slider combinations against measured per-avatar responses.
- [ ] Return a target range and a wider acceptable range for each relevant slider.
- [ ] Explain trade-offs and sliders that cannot be inferred from available views.
- [ ] Never claim an exact match when the input is underdetermined.

## Milestone 4: Usability and export

- [ ] Import/export verified Second Life shape formats.
- [ ] Export proposed values in a usable format.
- [ ] Add before/after visual comparison and iteration history.
- [ ] Add calibration quality checks and reproducible test fixtures.

## Non-negotiable engineering rules

- Do not invent slider names, parameter IDs, or visual effects.
- Do not assume one mesh body or viewer rendering.
- Keep image processing local by default.
- Keep current values separate from recommended ranges.
- Preserve user-entered values and calibration history.
