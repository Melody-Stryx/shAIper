export type SliderGroup = "Body" | "Head" | "Eyes" | "Ears" | "Nose" | "Mouth" | "Chin" | "Torso" | "Legs";

export interface ShapeSlider {
  id: string;
  parameterId: number;
  name: string;
  group: SliderGroup;
  internalMin: number;
  internalMax: number;
  sex: "male" | "female" | "both";
  sourceName: string;
  current: number | null;
  targetMin: number | null;
  targetMax: number | null;
}
