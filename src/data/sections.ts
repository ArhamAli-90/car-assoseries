export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  highlights: string[];
  layerCount: number;
  accentLabel: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  image: string;
  rating: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "Step 1",
    title: "Raw material sourcing",
    description:
      "Every alloy billet, forged steel rotor core, and Viton seal begins with certified metallurgical batches traced straight to the foundry melt certificate.",
    highlights: [
      "100% Virgin Japanese & German alloy billets",
      "Spectrometer verified chemical purity (ASTM A536)",
    ],
    layerCount: 3,
    accentLabel: "Metallurgy · Batch Verified",
  },
  {
    step: "Step 2",
    title: "Heat treatment & hardening",
    description:
      "Components undergo controlled vacuum carburizing and cryogenic stress-relief cycles so friction surfaces resist warping under extreme thermal loads.",
    highlights: [
      "Up to 62 HRC surface case hardening",
      "Cryogenic thermal stabilization to -180°C",
      "Zero micro-fracture ultrasonic grain test",
    ],
    layerCount: 4,
    accentLabel: "Cryo Temper · 62 HRC",
  },
  {
    step: "Step 3",
    title: "OEM quality assurance",
    description:
      "Before receiving a RevLine laser-etched SKU and QR fitment tag, each batch passes CMM dimensional scanning and dynamic load testing.",
    highlights: [
      "0.01mm Zeiss CMM optical tolerance pass",
      "Full VIN & AI cross-reference traceability",
    ],
    layerCount: 5,
    accentLabel: "CMM Verified · ±0.01mm",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "client-1",
    name: "Nadia Mansoor",
    role: "Service Operations Director",
    company: "Apex EuroGarage",
    location: "Lahore",
    quote:
      "Moving our workshop procurement to RevLine cut part return rates to virtually zero. Every brake rotor and gasket kit matches OEM bolt patterns on the first lift.",
    image: "/images/client-1.jpg",
    rating: "4.9 / 5",
  },
  {
    id: "client-2",
    name: "Marcus Vance",
    role: "Lead Track Engineer",
    company: "Vance Motorsport",
    location: "Dubai",
    quote:
      "Their cross-drilled high-carbon rotors and monotube dampers survived twelve consecutive endurance track days without thermal judder or seal weep.",
    image: "/images/client-2.jpg",
    rating: "5.0 / 5",
  },
  {
    id: "client-3",
    name: "Tariq Mehmood",
    role: "Fleet Maintenance Head",
    company: "Indus Logistics Fleet",
    location: "Karachi",
    quote:
      "With 90+ commercial pickups on the road daily, 48-hour dispatch and accurate VIN lookup keep our fleet uptime above 98% all year round.",
    image: "/images/client-3.jpg",
    rating: "4.9 / 5",
  },
  {
    id: "client-4",
    name: "Bilal Qureshi",
    role: "Managing Partner",
    company: "AutoCraft Motors",
    location: "Islamabad",
    quote:
      "Having instant SKU cross-referencing and the AI symptom matcher lets our counter advisors quote the exact overhaul kit in seconds instead of flipping thick paper catalogs.",
    image: "/images/client-4.jpg",
    rating: "5.0 / 5",
  },
];
