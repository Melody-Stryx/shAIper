# shAIper

A visual-to-slider assistant for Second Life avatar shapes, packaged as a standalone Windows desktop application.

## Product goal

Compare a desired body appearance with a user's current Second Life avatar and recommend **ranges** for the relevant Second Life shape sliders. The system calibrates against the user's own avatar rather than assume a specific mesh body.

## Current prototype

- Upload a target reference and current avatar front/side/back views.
- Import a Second Life **Appearance to XML** export directly.
- Read recognised shape parameters by their official viewer parameter IDs.
- Use the modern `u8` field when present to recover displayed 0–100 slider values.
- Support legacy XML `value` fields using the matching official avatar parameter limits.
- Edit target ranges and export a shAIper JSON profile.
- Keep image processing and profile data local; no image upload service is used.

## Desktop app

shAIper runs in its own Tauri window. It does not open a browser tab.

- **Launch:** open the installed `shAIper.exe`.
- **Updates:** the app checks GitHub Releases in the background on startup, verifies signed updates, installs them, and relaunches.
- **Development:** `npm run desktop:dev`.
- **Build:** `npm run desktop:build`.
- **Release:** push a version tag such as `v0.1.1`; GitHub Actions builds the Windows installer and publishes the signed updater manifest.

The updater signing key is deliberately not stored in this repository. See [Desktop release setup](doc/DESKTOP.md) for the one-time GitHub secret configuration.

## Exporting your shape from Second Life

In a viewer that supports the feature, open the Develop menu and choose **Avatar → Character Tests → Appearance to XML**. The viewer writes an XML archetype export. Import that XML using **Import shape** in shAIper.

The exact menu location can vary by viewer. The XML importer only imports recognised standard shape parameters; non-shape wearables and unrelated appearance parameters are ignored.

## Development

Requires Node.js 20+ and the Rust toolchain for desktop builds.

```bash
npm install
npm run dev
npm run build
npm run desktop:dev
npm run desktop:build
```

## Core principles

- Mesh-agnostic: learn the relationship between standard Second Life shape sliders and the avatar's rendered appearance.
- Evidence-led: never invent slider mappings or present unvalidated values as measured results.
- Range-based: return target and acceptable ranges, with trade-offs where sliders interact.
- Multi-view: use consistent front, side and back views where available; a single image cannot reveal hidden dimensions.
- Local-first: images and profile data remain on the device unless the user exports them.

## Planned system

1. **Input:** reference photos, avatar views, and current shape slider values.
2. **Visual analysis:** pose/landmark extraction and body-proportion measurements.
3. **Calibration:** controlled slider changes paired with before/after avatar captures.
4. **Mapping:** learn per-avatar slider response, including coupled effects.
5. **Optimisation:** find slider ranges that minimise visual proportion differences.
6. **Output:** reviewable ranges, trade-offs, and exportable shape-value changes.

## Important limitation

A photograph does not uniquely determine a 3D body, and a screenshot does not expose every Second Life shape parameter. Reliable recommendations require multiple consistent views and calibration examples linking known slider values to rendered avatar changes. The app must show missing evidence instead of fabricating precision.
