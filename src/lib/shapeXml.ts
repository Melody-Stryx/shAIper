import { sliderCatalog } from "../data/sliders";
import type { ShapeSlider } from "../types";

export interface ShapeImportResult {
  sliders: ShapeSlider[];
  warnings: string[];
  format: "modern-u8" | "legacy-value";
}

const clamp = (n: number) => Math.min(100, Math.max(0, Math.round(n)));

export function parseShapeXml(source: string): ShapeImportResult {
  const doc = new DOMParser().parseFromString(source, "application/xml");
  if (doc.querySelector("parsererror")) throw new Error("This file is not valid XML.");
  const root = doc.documentElement;
  if (root.tagName !== "linden_genepool") throw new Error("This does not look like a Second Life Appearance to XML export (missing linden_genepool root).");
  const params = [...doc.getElementsByTagName("param")];
  if (!params.length) throw new Error("No appearance parameters were found in this XML file.");

  const catalogById = new Map<number, typeof sliderCatalog[number]>();
  for (const item of sliderCatalog) catalogById.set(item.parameterId, item);
  const values = new Map<number, number>();
  let modernCount = 0;
  let legacyCount = 0;
  let ignored = 0;

  for (const node of params) {
    const id = Number(node.getAttribute("id"));
    const definition = catalogById.get(id);
    if (!definition) { ignored++; continue; }
    const wearable = node.getAttribute("wearable");
    if (wearable && wearable !== "shape") { ignored++; continue; }
    const u8Text = node.getAttribute("u8");
    const valueText = node.getAttribute("value");
    let value: number;
    if (u8Text !== null && Number.isFinite(Number(u8Text))) {
      value = clamp((Number(u8Text) / 255) * 100);
      modernCount++;
    } else if (valueText !== null && Number.isFinite(Number(valueText))) {
      const min = definition.internalMin;
      const max = definition.internalMax;
      if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) { ignored++; continue; }
      value = clamp(((Number(valueText) - min) / (max - min)) * 100);
      legacyCount++;
    } else { ignored++; continue; }
    values.set(id, value);
  }

  if (!values.size) throw new Error("No recognised Second Life shape sliders were found. Check that you exported Appearance to XML, not a different XML file.");
  const sliders = sliderCatalog.map(item => {
    const current = values.get(item.parameterId) ?? null;
    return { ...item, current, targetMin: current, targetMax: current } as ShapeSlider;
  });
  const warnings: string[] = [];
  if (ignored) warnings.push(`${ignored} unrelated or unrecognised parameters were ignored.`);
  if (legacyCount) warnings.push("This is a legacy export. Values were converted using the official viewer parameter limits; verify the imported values against the Appearance editor.");
  if (!modernCount) warnings.push("No u8 slider values were present. Import accuracy depends on the viewer parameter definitions used by this export.");
  return { sliders, warnings, format: modernCount ? "modern-u8" : "legacy-value" };
}
