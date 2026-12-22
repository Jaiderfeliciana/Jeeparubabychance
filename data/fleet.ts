type BaseCar = {
  name: string;
  kind: string;
  specs: string[];
  photo: string;
  /** Which part of the photo stays visible when it is cropped. */
  photoPosition: string;
  viewLabel: string;
};

type Season = { price: string; dates: string; week?: string };

export type Car = BaseCar &
  (
    | { pricing: "daily"; day: string; week: string }
    | { pricing: "seasonal"; low: Season; high: Season; unit?: string; note?: string }
  );

export const fleet: Car[] = [
  {
    name: "Budget Jeep",
    kind: "Wrangler Unlimited · 4-door",
    specs: ["5 seats", "Automatic", "4×4"],
    photo: "/assets/jeep-budget-aruba.webp",
    photoPosition: "42% 72%",
    viewLabel: "View Jeep",
    pricing: "daily",
    day: "$200",
    week: "$950",
  },
  {
    name: "Soft-top Jeep Wrangler",
    kind: "Rubicon · 4-door",
    specs: ["5 seats", "Automatic", "4×4"],
    photo: "/assets/jeep-softtop-black.jpg",
    photoPosition: "50% 55%",
    viewLabel: "View Jeep",
    pricing: "daily",
    day: "$250",
    week: "$1,050",
  },
  {
    name: "Jeep Gladiator",
    kind: "Rubicon · pickup",
    specs: ["5 seats", "Automatic", "4×4"],
    photo: "/assets/jeep-gladiator-black.jpg",
    photoPosition: "28% 60%",
    viewLabel: "View Jeep",
    pricing: "daily",
    day: "$300",
    week: "$1,250",
  },
  {
    name: "Hard-top Jeep Wrangler",
    kind: "Sahara · 4-door",
    specs: ["5 seats", "Automatic", "4×4"],
    photo: "/assets/jeep-hardtop-orange.jpg",
    photoPosition: "50% 65%",
    viewLabel: "View Jeep",
    pricing: "daily",
    day: "$250",
    week: "$1,050",
  },
  {
    name: "Hyundai Grand i10",
    kind: "Compact car · 4-door",
    specs: ["5 seats", "A/C", "Easy on gas"],
    photo: "/assets/hyundai-grand-i10-white.jpg",
    photoPosition: "45% 58%",
    viewLabel: "View Car",
    pricing: "seasonal",
    unit: "/ day",
    low: { price: "$55", dates: "01 May – 30 Nov", week: "$225 / 7 days" },
    high: { price: "$80", dates: "01 Dec – 01 May", week: "$300 / 7 days" },
    note: "Cash price",
  },
  {
    name: "Hyundai Creta 2017",
    kind: "Compact SUV · 4-door",
    specs: ["5 seats", "A/C", "SUV"],
    photo: "/assets/hyundai-creta-silver.jpg",
    photoPosition: "55% 60%",
    viewLabel: "View Car",
    pricing: "seasonal",
    unit: "/ day",
    low: { price: "$100", dates: "01 May – 30 Nov", week: "$475 / 7 days" },
    high: { price: "$150", dates: "01 Dec – 01 May", week: "$525 / 7 days" },
  },
  {
    name: "Hyundai Accent",
    kind: "Sedan · 4-door",
    specs: ["5 seats", "A/C", "Sedan"],
    photo: "/assets/hyundai-accent-red-aruba.jpg",
    photoPosition: "50% 66%",
    viewLabel: "View Car",
    pricing: "seasonal",
    unit: "/ day",
    low: { price: "$60", dates: "01 May – 30 Nov", week: "$250 / 7 days" },
    high: { price: "$85", dates: "01 Dec – 01 May", week: "$325 / 7 days" },
  },
];

/** Optional Collision Damage Waiver, per type of vehicle. */
export const insurance = [
  { vehicles: "Jeeps", day: "$30", deductible: "$5,000" },
  { vehicles: "Hyundai Creta SUV", day: "$20", deductible: "$2,500" },
  { vehicles: "Hyundai Grand i10 & Accent", day: "$15", deductible: "$2,000" },
];
