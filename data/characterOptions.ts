export type Option = {
  id: string;
  label: string;
};

export type BodyOption = Option & {
  /** Public URL under /public, e.g. /assets/character/body-u.png */
  assetSrc: string;
};

export type HatOption = Option & {
  /** Public URL under /public, e.g. /assets/character/Hat1.png */
  assetSrc: string;
};

export type SmileOption = Option & {
  /** Face art, e.g. /assets/character/Face1.svg */
  assetSrc: string;
};

export type LegOption = Option & {
  /** Leg art, e.g. /assets/character/Legs.svg */
  assetSrc: string;
};

export type PatternOption = Option & {
  /** Public URL under /public, e.g. /assets/patterns/pattern-blue.png */
  assetSrc: string;
};

export type PropItemOption = Option & {
  /** Kitchen / prop SVG under /public */
  assetSrc: string;
};

export type ColorOption = {
  id: string;
  name: string;
  hex: string;
};

export const bodyOptions: BodyOption[] = [
  {
    id: "body_u",
    label: "U shape",
    assetSrc: "/assets/character/body-u.png",
  },
  {
    id: "body_triangle",
    label: "Triangle",
    assetSrc: "/assets/character/body-triangle.png",
  },
  {
    id: "body_blob",
    label: "Blob",
    assetSrc: "/assets/character/body-blob.png",
  },
];

export const smileOptions: SmileOption[] = [
  { id: "face_1", label: "Face 1", assetSrc: "/assets/character/Face1.svg" },
  { id: "face_2", label: "Face 2", assetSrc: "/assets/character/Face2.svg" },
  { id: "face_3", label: "Face 3", assetSrc: "/assets/character/Face3.svg" },
  { id: "face_4", label: "Face 4", assetSrc: "/assets/character/Face4.svg" },
  { id: "face_5", label: "Face 5", assetSrc: "/assets/character/Face5.svg" },
];

export const hatOptions: HatOption[] = [
  { id: "hat_1", label: "Hat 1", assetSrc: "/assets/character/hat1.svg" },
  { id: "hat_2", label: "Hat 2", assetSrc: "/assets/character/hat2.svg" },
  { id: "hat_3", label: "Hat 3", assetSrc: "/assets/character/hat3.svg" },
  { id: "hat_4", label: "Hat 4", assetSrc: "/assets/character/hat4.svg" },
  { id: "hat_5", label: "Hat 5", assetSrc: "/assets/character/hat5.svg" },
];

export const patternOptions: PatternOption[] = [
  { id: "pattern_yellow_cream", label: "Yellow Cream", assetSrc: "/assets/patterns/pattern-yellow-cream.png" },
  { id: "pattern_blue", label: "Blue", assetSrc: "/assets/patterns/pattern-blue.png" },
  { id: "pattern_white_pink", label: "White Pink", assetSrc: "/assets/patterns/pattern-white-pink.png" },
  { id: "pattern_red", label: "Red", assetSrc: "/assets/patterns/pattern-red.png" },
  { id: "pattern_yellow_bright", label: "Yellow Bright", assetSrc: "/assets/patterns/pattern-yellow-bright.png" },
];

/** Only one leg asset in the folder; add more entries here when you add more files. */
export const legOptions: LegOption[] = [
  { id: "legs_default", label: "Legs", assetSrc: "/assets/character/Legs.svg" },
];

export const propItemOptions: PropItemOption[] = [
  { id: "prop_blender", label: "Blender", assetSrc: "/assets/items/blender.svg" },
  { id: "prop_knife", label: "Knife", assetSrc: "/assets/items/knife.svg" },
  {
    id: "prop_rolling_pin",
    label: "Rolling pin",
    assetSrc: "/assets/items/rolling-pin.svg",
  },
  { id: "prop_spatula", label: "Spatula", assetSrc: "/assets/items/spatula.svg" },
  { id: "prop_spoon", label: "Spoon", assetSrc: "/assets/items/spoon.svg" },
  { id: "prop_whisk", label: "Whisk", assetSrc: "/assets/items/whisk.svg" },
];

export const colors: ColorOption[] = [
  { id: "sun", name: "Sun", hex: "#F59E0B" },
  { id: "peach", name: "Peach", hex: "#FB7185" },
  { id: "mint", name: "Mint", hex: "#34D399" },
  { id: "sky", name: "Sky", hex: "#38BDF8" },
  { id: "violet", name: "Violet", hex: "#A78BFA" },
  { id: "ocean", name: "Ocean", hex: "#22D3EE" },
  { id: "caramel", name: "Caramel", hex: "#FBBF24" },
  { id: "grape", name: "Grape", hex: "#7C3AED" },
];
