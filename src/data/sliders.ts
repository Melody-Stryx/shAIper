export type SliderGroup = "Body" | "Torso" | "Legs" | "Head";

export interface ShapeSlider {
  id: string;
  name: string;
  group: SliderGroup;
  current: number;
  targetMin: number;
  targetMax: number;
  note?: string;
}

// Starter catalogue only. The complete official slider catalogue and measured
// visual effects will be added from verified viewer/shape data, not guessed.
export const starterSliders: ShapeSlider[] = [
  { id: "height", name: "Height", group: "Body", current: 50, targetMin: 50, targetMax: 50 },
  { id: "body_fat", name: "Body Fat", group: "Body", current: 50, targetMin: 50, targetMax: 50 },
  { id: "torso_muscles", name: "Torso Muscles", group: "Body", current: 50, targetMin: 50, targetMax: 50 },
  { id: "torso_length", name: "Torso Length", group: "Torso", current: 50, targetMin: 50, targetMax: 50 },
  { id: "shoulder_width", name: "Shoulder Width", group: "Torso", current: 50, targetMin: 50, targetMax: 50 },
  { id: "hip_width", name: "Hip Width", group: "Torso", current: 50, targetMin: 50, targetMax: 50 },
  { id: "hip_length", name: "Hip Length", group: "Torso", current: 50, targetMin: 50, targetMax: 50 },
  { id: "leg_length", name: "Leg Length", group: "Legs", current: 50, targetMin: 50, targetMax: 50 },
  { id: "leg_muscles", name: "Leg Muscles", group: "Legs", current: 50, targetMin: 50, targetMax: 50 },
  { id: "foot_size", name: "Foot Size", group: "Legs", current: 50, targetMin: 50, targetMax: 50 },
  { id: "head_size", name: "Head Size", group: "Head", current: 50, targetMin: 50, targetMax: 50 },
  { id: "eye_size", name: "Eye Size", group: "Head", current: 50, targetMin: 50, targetMax: 50 }
];

export const groups: SliderGroup[] = ["Body", "Torso", "Legs", "Head"];
