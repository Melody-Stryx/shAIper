# shAIper

A visual-to-slider assistant for Second Life avatar shapes.

## Product goal

Compare a desired body appearance with a user's current Second Life avatar and recommend **ranges** for the relevant Second Life shape sliders. The system must calibrate against the user's own avatar rather than assume a specific mesh body.

## Core principles

- Mesh-agnostic: learn the relationship between standard Second Life shape sliders and the avatar's rendered appearance.
- Evidence-led: never invent slider mappings or present unvalidated values as measured results.
- Range-based: return target and acceptable ranges, with trade-offs where sliders interact.
- Multi-view: use consistent front, side and back views where available; a single image cannot reveal hidden dimensions.
- User-controlled: images and shape data stay local in the initial client-side prototype.

## Current milestone

Establish the application shell, image intake, shape-value data model, and range-based recommendation interface. The first prototype is deliberately honest about the boundary between collecting inputs and producing validated recommendations.

## Planned system

1. **Input:** reference photos, avatar views, and current shape slider values.
2. **Visual analysis:** pose/landmark extraction and body-proportion measurements.
3. **Calibration:** controlled slider changes paired with before/after avatar captures.
4. **Mapping:** learn per-avatar slider response, including coupled effects.
5. **Optimisation:** find slider ranges that minimise visual proportion differences.
6. **Output:** reviewable ranges, trade-offs, and exportable shape-value changes.

## Development

Requires Node.js 20+.

```bash
npm install
npm run dev
```

## Important limitation

A photograph does not uniquely determine a 3D body, and a screenshot does not expose every Second Life shape parameter. Reliable recommendations require multiple consistent views and calibration examples linking known slider values to rendered avatar changes. The app must show missing evidence instead of fabricating precision.
