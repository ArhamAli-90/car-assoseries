export type PartCategorySlug = "engine" | "brakes" | "suspension" | "transmission";

export type CurrencyCode = "USD" | "PKR";

export interface VehicleCompatibility {
  make: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  engineCode?: string;
}

export interface SparePart {
  id: string;
  sku: string;
  oemNumber: string;
  name: string;
  category: PartCategorySlug;
  categoryLabel: string;
  priceUsd: number;
  pricePkr: number;
  image: string;
  badge?: string;
  inStock: boolean;
  stockCount: number;
  warrantyMonths: number;
  leadTimeHours: number;
  shortDesc: string;
  specs: Record<string, string>;
  compatibleVehicles: VehicleCompatibility[];
  symptoms: string[];
  keywords: string[];
}

export interface PartCategoryCard {
  slug: PartCategorySlug;
  title: string;
  description: string;
  image: string;
  partCount: number;
  accentSpec: string;
}

export interface CartItem {
  part: SparePart;
  quantity: number;
}

export interface AIPartFinderRequest {
  query?: string;
  vin?: string;
  make?: string;
  model?: string;
  year?: number;
  category?: PartCategorySlug | "all";
  imageName?: string;
  imageTags?: string[];
}

export interface AIPartMatch {
  part: SparePart;
  confidence: number;
  matchReasons: string[];
  fitmentVerified: boolean;
}

export interface AIPartFinderResponse {
  mode: "local-fitment-engine" | "llm-ai-provider";
  decodedVehicle: {
    vin?: string;
    make?: string;
    model?: string;
    year?: number;
    chassisHint?: string;
  } | null;
  diagnosticSummary: string;
  matches: AIPartMatch[];
  integrationStatus: {
    readyForExternalAI: boolean;
    supportedProviders: string[];
    endpoint: string;
  };
}
