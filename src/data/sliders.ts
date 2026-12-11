import type { ShapeSlider, SliderGroup } from "../types";

// Generated from Linden Lab's official avatar_lad.xml shape definitions.
// Source: https://github.com/secondlife/viewer/blob/develop/indra/newview/character/avatar_lad.xml
// Only visible shape controls (wearable=shape, group=0, edit_group=shape_*) are included.
export const sliderCatalog = [
  {
    "id": "sl-33",
    "parameterId": 33,
    "name": "Height",
    "group": "Body",
    "internalMin": -2.3,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Height"
  },
  {
    "id": "sl-34",
    "parameterId": 34,
    "name": "Body Thickness",
    "group": "Body",
    "internalMin": -0.7,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Thickness"
  },
  {
    "id": "sl-637",
    "parameterId": 637,
    "name": "Body Fat",
    "group": "Body",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Body Fat"
  },
  {
    "id": "sl-11001",
    "parameterId": 11001,
    "name": "Hover",
    "group": "Body",
    "internalMin": -2,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Hover"
  },
  {
    "id": "sl-682",
    "parameterId": 682,
    "name": "Head Size",
    "group": "Head",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Head Size"
  },
  {
    "id": "sl-647",
    "parameterId": 647,
    "name": "Head Stretch",
    "group": "Head",
    "internalMin": -0.5,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Squash_Stretch_Head"
  },
  {
    "id": "sl-193",
    "parameterId": 193,
    "name": "Head Shape",
    "group": "Head",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Head Shape"
  },
  {
    "id": "sl-646",
    "parameterId": 646,
    "name": "Egg Head",
    "group": "Head",
    "internalMin": -1.3,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Egg_Head"
  },
  {
    "id": "sl-773",
    "parameterId": 773,
    "name": "Head Length",
    "group": "Head",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Head Length"
  },
  {
    "id": "sl-662",
    "parameterId": 662,
    "name": "Face Shear",
    "group": "Head",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Face Shear"
  },
  {
    "id": "sl-629",
    "parameterId": 629,
    "name": "Forehead Angle",
    "group": "Head",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Forehead Angle"
  },
  {
    "id": "sl-1",
    "parameterId": 1,
    "name": "Brow Size",
    "group": "Head",
    "internalMin": -0.3,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Big_Brow"
  },
  {
    "id": "sl-18",
    "parameterId": 18,
    "name": "Upper Cheeks",
    "group": "Head",
    "internalMin": -1.5,
    "internalMax": 2.5,
    "sex": "both",
    "sourceName": "Puffy_Upper_Cheeks"
  },
  {
    "id": "sl-10",
    "parameterId": 10,
    "name": "Lower Cheeks",
    "group": "Head",
    "internalMin": -1.5,
    "internalMax": 3,
    "sex": "both",
    "sourceName": "Sunken_Cheeks"
  },
  {
    "id": "sl-14",
    "parameterId": 14,
    "name": "Cheek Bones",
    "group": "Head",
    "internalMin": -0.5,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "High_Cheek_Bones"
  },
  {
    "id": "sl-690",
    "parameterId": 690,
    "name": "Eye Size",
    "group": "Eyes",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Eye Size"
  },
  {
    "id": "sl-24",
    "parameterId": 24,
    "name": "Eye Opening",
    "group": "Eyes",
    "internalMin": -1.5,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Wide_Eyes"
  },
  {
    "id": "sl-196",
    "parameterId": 196,
    "name": "Eye Spacing",
    "group": "Eyes",
    "internalMin": -2,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Eye Spacing"
  },
  {
    "id": "sl-650",
    "parameterId": 650,
    "name": "Outer Eye Corner",
    "group": "Eyes",
    "internalMin": -1.3,
    "internalMax": 1.2,
    "sex": "both",
    "sourceName": "Eyelid_Corner_Up"
  },
  {
    "id": "sl-880",
    "parameterId": 880,
    "name": "Inner Eye Corner",
    "group": "Eyes",
    "internalMin": -1.3,
    "internalMax": 1.2,
    "sex": "both",
    "sourceName": "Eyelid_Inner_Corner_Up"
  },
  {
    "id": "sl-769",
    "parameterId": 769,
    "name": "Eye Depth",
    "group": "Eyes",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Eye Depth"
  },
  {
    "id": "sl-21",
    "parameterId": 21,
    "name": "Upper Eyelid Fold",
    "group": "Eyes",
    "internalMin": -0.2,
    "internalMax": 1.3,
    "sex": "both",
    "sourceName": "Upper_Eyelid_Fold"
  },
  {
    "id": "sl-23",
    "parameterId": 23,
    "name": "Eye Bags",
    "group": "Eyes",
    "internalMin": -0.5,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Baggy_Eyes"
  },
  {
    "id": "sl-765",
    "parameterId": 765,
    "name": "Puffy Eyelids",
    "group": "Eyes",
    "internalMin": -0.3,
    "internalMax": 2.5,
    "sex": "both",
    "sourceName": "Puffy_Lower_Lids"
  },
  {
    "id": "sl-518",
    "parameterId": 518,
    "name": "Eyelash Length",
    "group": "Eyes",
    "internalMin": -0.3,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Eyelashes_Long"
  },
  {
    "id": "sl-664",
    "parameterId": 664,
    "name": "Eye Pop",
    "group": "Eyes",
    "internalMin": -1.3,
    "internalMax": 1.3,
    "sex": "both",
    "sourceName": "Pop_Eye"
  },
  {
    "id": "sl-35",
    "parameterId": 35,
    "name": "Ear Size",
    "group": "Ears",
    "internalMin": -1,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Big_Ears"
  },
  {
    "id": "sl-15",
    "parameterId": 15,
    "name": "Ear Angle",
    "group": "Ears",
    "internalMin": -0.5,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Ears_Out"
  },
  {
    "id": "sl-22",
    "parameterId": 22,
    "name": "Attached Earlobes",
    "group": "Ears",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Attached_Earlobes"
  },
  {
    "id": "sl-796",
    "parameterId": 796,
    "name": "Ear Tips",
    "group": "Ears",
    "internalMin": -0.4,
    "internalMax": 3,
    "sex": "both",
    "sourceName": "Pointy_Ears"
  },
  {
    "id": "sl-2",
    "parameterId": 2,
    "name": "Nose Size",
    "group": "Nose",
    "internalMin": -0.8,
    "internalMax": 2.5,
    "sex": "both",
    "sourceName": "Nose_Big_Out"
  },
  {
    "id": "sl-517",
    "parameterId": 517,
    "name": "Nose Width",
    "group": "Nose",
    "internalMin": -0.5,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Wide_Nose"
  },
  {
    "id": "sl-4",
    "parameterId": 4,
    "name": "Nostril Width",
    "group": "Nose",
    "internalMin": -0.5,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Broad_Nostrils"
  },
  {
    "id": "sl-759",
    "parameterId": 759,
    "name": "Nostril Division",
    "group": "Nose",
    "internalMin": -1,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Low_Septum_Nose"
  },
  {
    "id": "sl-20",
    "parameterId": 20,
    "name": "Nose Thickness",
    "group": "Nose",
    "internalMin": -0.5,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Bulbous_Nose"
  },
  {
    "id": "sl-11",
    "parameterId": 11,
    "name": "Upper Bridge",
    "group": "Nose",
    "internalMin": -0.5,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Noble_Nose_Bridge"
  },
  {
    "id": "sl-758",
    "parameterId": 758,
    "name": "Lower Bridge",
    "group": "Nose",
    "internalMin": -1.5,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Lower_Bridge_Nose"
  },
  {
    "id": "sl-27",
    "parameterId": 27,
    "name": "Bridge Width",
    "group": "Nose",
    "internalMin": -1.3,
    "internalMax": 1.2,
    "sex": "both",
    "sourceName": "Wide_Nose_Bridge"
  },
  {
    "id": "sl-19",
    "parameterId": 19,
    "name": "Nose Tip Angle",
    "group": "Nose",
    "internalMin": -1.5,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Upturned_Nose_Tip"
  },
  {
    "id": "sl-6",
    "parameterId": 6,
    "name": "Nose Tip Shape",
    "group": "Nose",
    "internalMin": -0.3,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Bulbous_Nose_Tip"
  },
  {
    "id": "sl-656",
    "parameterId": 656,
    "name": "Crooked Nose",
    "group": "Nose",
    "internalMin": -2,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Crooked_Nose"
  },
  {
    "id": "sl-155",
    "parameterId": 155,
    "name": "Lip Width",
    "group": "Mouth",
    "internalMin": -0.9,
    "internalMax": 1.3,
    "sex": "both",
    "sourceName": "Lip Width"
  },
  {
    "id": "sl-653",
    "parameterId": 653,
    "name": "Lip Fullness",
    "group": "Mouth",
    "internalMin": -1,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Tall_Lips"
  },
  {
    "id": "sl-505",
    "parameterId": 505,
    "name": "Lip Thickness",
    "group": "Mouth",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Lip Thickness"
  },
  {
    "id": "sl-799",
    "parameterId": 799,
    "name": "Lip Ratio",
    "group": "Mouth",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Lip Ratio"
  },
  {
    "id": "sl-506",
    "parameterId": 506,
    "name": "Mouth Position",
    "group": "Mouth",
    "internalMin": -2,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Mouth_Height"
  },
  {
    "id": "sl-659",
    "parameterId": 659,
    "name": "Mouth Corner",
    "group": "Mouth",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Mouth Corner"
  },
  {
    "id": "sl-764",
    "parameterId": 764,
    "name": "Lip Cleft Depth",
    "group": "Mouth",
    "internalMin": -0.5,
    "internalMax": 1.2,
    "sex": "both",
    "sourceName": "Lip_Cleft_Deep"
  },
  {
    "id": "sl-25",
    "parameterId": 25,
    "name": "Lip Cleft",
    "group": "Mouth",
    "internalMin": -0.8,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Wide_Lip_Cleft"
  },
  {
    "id": "sl-663",
    "parameterId": 663,
    "name": "Shift Mouth",
    "group": "Mouth",
    "internalMin": -2,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Shift_Mouth"
  },
  {
    "id": "sl-7",
    "parameterId": 7,
    "name": "Chin Angle",
    "group": "Chin",
    "internalMin": -0.5,
    "internalMax": 0.5,
    "sex": "both",
    "sourceName": "Weak_Chin"
  },
  {
    "id": "sl-17",
    "parameterId": 17,
    "name": "Jaw Shape",
    "group": "Chin",
    "internalMin": -0.5,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Square_Jaw"
  },
  {
    "id": "sl-185",
    "parameterId": 185,
    "name": "Chin Depth",
    "group": "Chin",
    "internalMin": -1,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Deep_Chin"
  },
  {
    "id": "sl-760",
    "parameterId": 760,
    "name": "Jaw Angle",
    "group": "Chin",
    "internalMin": -1.2,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Jaw_Angle"
  },
  {
    "id": "sl-665",
    "parameterId": 665,
    "name": "Jaw Jut",
    "group": "Chin",
    "internalMin": -2,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Jaw_Jut"
  },
  {
    "id": "sl-12",
    "parameterId": 12,
    "name": "Jowls",
    "group": "Chin",
    "internalMin": -0.5,
    "internalMax": 2.5,
    "sex": "both",
    "sourceName": "Jowls"
  },
  {
    "id": "sl-5",
    "parameterId": 5,
    "name": "Chin Cleft",
    "group": "Chin",
    "internalMin": -0.1,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Cleft_Chin"
  },
  {
    "id": "sl-13",
    "parameterId": 13,
    "name": "Upper Chin Cleft",
    "group": "Chin",
    "internalMin": 0,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Cleft_Chin_Upper"
  },
  {
    "id": "sl-8",
    "parameterId": 8,
    "name": "Chin-Neck",
    "group": "Chin",
    "internalMin": -0.5,
    "internalMax": 1.5,
    "sex": "both",
    "sourceName": "Double_Chin"
  },
  {
    "id": "sl-678",
    "parameterId": 678,
    "name": "Torso Muscles",
    "group": "Torso",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "male",
    "sourceName": "Torso Muscles"
  },
  {
    "id": "sl-649",
    "parameterId": 649,
    "name": "Torso Muscles",
    "group": "Torso",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "female",
    "sourceName": "Torso Muscles"
  },
  {
    "id": "sl-683",
    "parameterId": 683,
    "name": "Neck Thickness",
    "group": "Torso",
    "internalMin": -0.4,
    "internalMax": 0.2,
    "sex": "both",
    "sourceName": "Neck Thickness"
  },
  {
    "id": "sl-756",
    "parameterId": 756,
    "name": "Neck Length",
    "group": "Torso",
    "internalMin": -1,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Neck Length"
  },
  {
    "id": "sl-36",
    "parameterId": 36,
    "name": "Shoulders",
    "group": "Torso",
    "internalMin": -1.8,
    "internalMax": 1.4,
    "sex": "both",
    "sourceName": "Shoulders"
  },
  {
    "id": "sl-685",
    "parameterId": 685,
    "name": "Pectorals",
    "group": "Torso",
    "internalMin": -0.5,
    "internalMax": 1.1,
    "sex": "male",
    "sourceName": "Chest_Male_No_Pecs"
  },
  {
    "id": "sl-105",
    "parameterId": 105,
    "name": "Breast Size",
    "group": "Torso",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "female",
    "sourceName": "Breast Size"
  },
  {
    "id": "sl-507",
    "parameterId": 507,
    "name": "Breast Buoyancy",
    "group": "Torso",
    "internalMin": -1.5,
    "internalMax": 2,
    "sex": "female",
    "sourceName": "Breast_Gravity"
  },
  {
    "id": "sl-684",
    "parameterId": 684,
    "name": "Breast Cleavage",
    "group": "Torso",
    "internalMin": -0.3,
    "internalMax": 1.3,
    "sex": "female",
    "sourceName": "Breast_Female_Cleavage"
  },
  {
    "id": "sl-693",
    "parameterId": 693,
    "name": "Arm Length",
    "group": "Torso",
    "internalMin": -1,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Arm Length"
  },
  {
    "id": "sl-675",
    "parameterId": 675,
    "name": "Hand Size",
    "group": "Torso",
    "internalMin": -0.3,
    "internalMax": 0.3,
    "sex": "both",
    "sourceName": "Hand Size"
  },
  {
    "id": "sl-38",
    "parameterId": 38,
    "name": "Torso Length",
    "group": "Torso",
    "internalMin": -1,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Torso Length"
  },
  {
    "id": "sl-676",
    "parameterId": 676,
    "name": "Love Handles",
    "group": "Torso",
    "internalMin": -1,
    "internalMax": 2,
    "sex": "both",
    "sourceName": "Love_Handles"
  },
  {
    "id": "sl-157",
    "parameterId": 157,
    "name": "Belly Size",
    "group": "Torso",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Belly Size"
  },
  {
    "id": "sl-652",
    "parameterId": 652,
    "name": "Leg Muscles",
    "group": "Legs",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Leg Muscles"
  },
  {
    "id": "sl-692",
    "parameterId": 692,
    "name": "Leg Length",
    "group": "Legs",
    "internalMin": -1,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Leg Length"
  },
  {
    "id": "sl-37",
    "parameterId": 37,
    "name": "Hip Width",
    "group": "Legs",
    "internalMin": -3.2,
    "internalMax": 2.8,
    "sex": "both",
    "sourceName": "Hip Width"
  },
  {
    "id": "sl-842",
    "parameterId": 842,
    "name": "Hip Length",
    "group": "Legs",
    "internalMin": -1,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Hip Length"
  },
  {
    "id": "sl-795",
    "parameterId": 795,
    "name": "Butt Size",
    "group": "Legs",
    "internalMin": 0,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Butt Size"
  },
  {
    "id": "sl-879",
    "parameterId": 879,
    "name": "Package",
    "group": "Legs",
    "internalMin": -0.5,
    "internalMax": 2,
    "sex": "male",
    "sourceName": "Male_Package"
  },
  {
    "id": "sl-753",
    "parameterId": 753,
    "name": "Saddle Bags",
    "group": "Legs",
    "internalMin": -0.5,
    "internalMax": 3,
    "sex": "both",
    "sourceName": "Saddlebags"
  },
  {
    "id": "sl-841",
    "parameterId": 841,
    "name": "Knee Angle",
    "group": "Legs",
    "internalMin": -1,
    "internalMax": 1,
    "sex": "both",
    "sourceName": "Bowed_Legs"
  },
  {
    "id": "sl-515",
    "parameterId": 515,
    "name": "Foot Size",
    "group": "Legs",
    "internalMin": -1,
    "internalMax": 3,
    "sex": "both",
    "sourceName": "Foot_Size"
  }
] as const;

export const groups: SliderGroup[] = ["Body", "Head", "Eyes", "Ears", "Nose", "Mouth", "Chin", "Torso", "Legs"];

export const starterSliders: ShapeSlider[] = sliderCatalog.map(item => ({
  ...item,
  current: null,
  targetMin: null,
  targetMax: null
}));
