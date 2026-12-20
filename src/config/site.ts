export const siteConfig = {
  brand: {
    name: "RevLine",
    tagline: "Precision OEM & Performance Spare Parts",
    description:
      "High-durability OEM and performance spare parts crafted to keep modern engines running at optimal efficiency.",
    location: "Lahore · Karachi · Global Dispatch",
    email: "sales@revlineparts.com",
    whatsappNumber: "+92 300 0000000",
    whatsappHref: "https://wa.me/923000000000",
  },
  hero: {
    eyebrow: "Automotive precision",
    headline: "Precision engineered for peak performance cars.",
    subtitle:
      "High-durability OEM and performance spare parts crafted to keep modern engines running at optimal efficiency.",
    primaryCta: "Explore catalog",
    secondaryCta: "Try AI Part Finder",
    photoCaption: "Built to handle high-mileage demands · VIN & AI Fitment Ready",
    sealLabel: "ISO 9001 · OEM CERTIFIED ·",
  },
  metrics: [
    { value: "25+", label: "Years expertise" },
    { value: "15k+", label: "Parts available" },
    { value: "99.8%", label: "Quality passed" },
    { value: "48h", label: "Express dispatch" },
  ],
  ctaBanner: {
    eyebrow: "Ready to upgrade",
    headline: "Find your best part today for your car and do a test drive.",
    subtitle:
      "Verify exact OEM compatibility by VIN, model, or symptom and get workshop-tested components delivered directly to your garage.",
    primaryCta: "Explore catalog",
    secondaryCta: "Contact sales",
    photoCaption: "Automated QC inspection before every single dispatch",
  },
  currencyRates: {
    USD: { symbol: "$", code: "USD" as const },
    PKR: { symbol: "₨", code: "PKR" as const },
  },
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Categories", href: "#categories" },
    { label: "Products", href: "#products" },
    { label: "Process", href: "#process" },
    { label: "Clients", href: "#testimonials" },
  ],
} as const;
