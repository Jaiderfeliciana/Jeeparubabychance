export type OptionGroup = { label: string; options: string[] };

export const carTypes = [
  "Budget Jeep",
  "Soft-top Jeep Wrangler",
  "Hard-top Jeep Wrangler",
  "Jeep Gladiator",
  "Hyundai Grand i10",
  "Hyundai Creta 2017",
  "Hyundai Accent",
];

export const times = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
];

export const pickupLocations = [
  "Queen Beatrix Airport (free)",
  "Cruise ship port (free)",
  "Hotel / apartment (free)",
];

export const dropOffLocations = [
  "Same as pickup",
  "Queen Beatrix Airport (free)",
  "Cruise ship port (free)",
  "Hotel / apartment (free)",
];

export const airlines: OptionGroup[] = [
  {
    label: "United States",
    options: [
      "American Airlines",
      "Delta Air Lines",
      "United Airlines",
      "JetBlue",
      "Southwest Airlines",
      "Spirit Airlines",
      "Sun Country Airlines",
    ],
  },
  {
    label: "Canada",
    options: [
      "Air Canada",
      "WestJet",
      "Air Transat",
      "Sunwing",
    ],
  },
  {
    label: "Europe",
    options: [
      "KLM",
      "TUI",
      "Air Europa",
      "Condor",
    ],
  },
  {
    label: "Latin America & Caribbean",
    options: [
      "Copa Airlines",
      "Avianca",
      "LATAM",
      "Arajet",
      "Wingo",
      "Aruba Airlines",
      "Divi Divi Air",
      "EZAir",
      "Winair",
      "interCaribbean Airways",
    ],
  },
  {
    label: "Other",
    options: [
      "Private / charter flight",
      "Arriving by cruise ship",
      "Already on the island (n/a)",
      "Other airline",
    ],
  },
];

export const hotels: OptionGroup[] = [
  {
    label: "Palm Beach",
    options: [
      "Hilton Aruba Caribbean Resort",
      "Hyatt Regency Aruba",
      "The Ritz-Carlton, Aruba",
      "Marriott Aruba Resort & Stellaris Casino",
      "Marriott’s Aruba Ocean Club",
      "Marriott’s Aruba Surf Club",
      "Holiday Inn Resort Aruba",
      "Barceló Aruba",
      "RIU Palace Aruba",
      "RIU Palace Antillas",
      "Playa Linda Beach Resort",
      "Occidental at Palm Beach",
      "Embassy Suites by Hilton Aruba",
      "Hilton Garden Inn Aruba Palm Beach",
      "Radisson Blu Aruba",
      "Divi Aruba Phoenix Beach Resort",
      "Hotel Riu Palace Antillas",
    ],
  },
  {
    label: "Eagle Beach",
    options: [
      "Amsterdam Manor Beach Resort",
      "Bucuti & Tara Beach Resort",
      "Costa Linda Beach Resort",
      "La Cabana Beach Resort",
      "Manchebo Beach Resort",
      "Eagle Aruba Resort",
      "Aruba Beach Club",
      "Casa del Mar Beach Resort",
    ],
  },
  {
    label: "Druif / Manchebo",
    options: [
      "Divi Aruba All Inclusive",
      "Tamarijn Aruba All Inclusive",
      "Divi Village Golf & Beach Resort",
      "Tierra del Sol Resort & Golf",
    ],
  },
  {
    label: "Oranjestad",
    options: [
      "Renaissance Wind Creek Aruba Resort",
      "Talk of the Town Hotel",
      "Courtyard by Marriott Aruba",
    ],
  },
  {
    label: "Condominiums",
    options: [
      "Aruba Ocean Villas",
      "Oceania Residences",
      "Palm Beach Condos",
      "Gold Coast Aruba",
      "Azure Beach Residences",
      "Eagle Beach Condos",
    ],
  },
  {
    label: "Other",
    options: [
      "Private apartment / Airbnb (enter address in notes)",
      "Other hotel",
    ],
  },
];

export const flightCodes = [
  { code: "AA ", airline: "American Airlines" },
  { code: "DL ", airline: "Delta Air Lines" },
  { code: "UA ", airline: "United Airlines" },
  { code: "B6 ", airline: "JetBlue" },
  { code: "WN ", airline: "Southwest Airlines" },
  { code: "NK ", airline: "Spirit Airlines" },
  { code: "SY ", airline: "Sun Country" },
  { code: "AC ", airline: "Air Canada" },
  { code: "WS ", airline: "WestJet" },
  { code: "TS ", airline: "Air Transat" },
  { code: "WG ", airline: "Sunwing" },
  { code: "KL ", airline: "KLM" },
  { code: "OR ", airline: "TUI" },
  { code: "UX ", airline: "Air Europa" },
  { code: "DE ", airline: "Condor" },
  { code: "CM ", airline: "Copa Airlines" },
  { code: "AV ", airline: "Avianca" },
  { code: "LA ", airline: "LATAM" },
  { code: "DM ", airline: "Arajet" },
  { code: "P5 ", airline: "Wingo" },
  { code: "AG ", airline: "Aruba Airlines" },
  { code: "3R ", airline: "Divi Divi Air" },
  { code: "EZ ", airline: "EZAir" },
  { code: "WM ", airline: "Winair" },
  { code: "JY ", airline: "interCaribbean" },
  { code: "n/a", airline: "No flight" },
];
