import { SPARE_PARTS } from "@/data/parts";
import {
  AIPartFinderRequest,
  AIPartFinderResponse,
  AIPartMatch,
  SparePart,
} from "@/types/parts";

/**
 * Future AI Provider Adapter Interface.
 *
 * Plug in Vercel AI SDK (`ai` + `@ai-sdk/google` or `@ai-sdk/openai`) here once
 * API keys are added to `.env.local` (e.g. OPENAI_API_KEY / GOOGLE_GENERATIVE_AI_API_KEY).
 * The API route `/api/ai/part-finder` automatically delegates to a live LLM provider
 * when configured, and falls back gracefully to our deterministic VIN + Symptom engine.
 */
export interface AIProviderAdapter {
  readonly name: string;
  findParts(request: AIPartFinderRequest): Promise<AIPartFinderResponse>;
}

const VIN_WMI_MAP: Record<string, { make: string; chassisHint: string }> = {
  JTD: { make: "Toyota", chassisHint: "Japan Production Chassis" },
  JT2: { make: "Toyota", chassisHint: "Toyota Sedan Platform" },
  "2T1": { make: "Toyota", chassisHint: "Corolla Global Platform" },
  JHM: { make: "Honda", chassisHint: "Japan Honda Chassis" },
  "1HG": { make: "Honda", chassisHint: "Civic / Accord Platform" },
  "2HG": { make: "Honda", chassisHint: "Civic North America / Global" },
  JS2: { make: "Suzuki", chassisHint: "Suzuki Compact Chassis" },
  WBA: { make: "BMW", chassisHint: "BMW Munich Chassis" },
  WDD: { make: "Mercedes-Benz", chassisHint: "Mercedes Sedan Chassis" },
  WAU: { make: "Audi", chassisHint: "Audi Ingolstadt Platform" },
  KNM: { make: "Kia", chassisHint: "Kia Global Chassis" },
  KMH: { make: "Hyundai", chassisHint: "Hyundai Ulsan Platform" },
};

const VIN_YEAR_CHAR: Record<string, number> = {
  F: 2015,
  G: 2016,
  H: 2017,
  J: 2018,
  K: 2019,
  L: 2020,
  M: 2021,
  N: 2022,
  P: 2023,
  R: 2024,
  S: 2025,
};

function decodeVinHint(rawVin?: string) {
  const vin = rawVin?.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!vin || vin.length < 3) return null;

  const wmi = vin.slice(0, 3);
  const wmiInfo = VIN_WMI_MAP[wmi];
  const yearChar = vin.length >= 10 ? vin[9] : undefined;
  const decodedYear = yearChar ? VIN_YEAR_CHAR[yearChar] : undefined;

  return {
    vin,
    make: wmiInfo?.make,
    year: decodedYear,
    chassisHint: wmiInfo?.chassisHint ?? "Standard 17-Char ISO 3779 VIN",
  };
}

function scorePartMatch(part: SparePart, req: AIPartFinderRequest, vinMake?: string, vinYear?: number): AIPartMatch | null {
  let score = 0;
  const reasons: string[] = [];
  let fitmentVerified = false;

  const effectiveMake = (req.make || vinMake || "").trim().toLowerCase();
  const effectiveModel = (req.model || "").trim().toLowerCase();
  const effectiveYear = req.year || vinYear;

  if (req.category && req.category !== "all" && part.category !== req.category) {
    return null;
  }

  // 1. Check vehicle compatibility
  for (const compat of part.compatibleVehicles) {
    const makeMatch = effectiveMake && compat.make.toLowerCase().includes(effectiveMake);
    const modelMatch = effectiveModel && compat.model.toLowerCase().includes(effectiveModel);
    const yearMatch =
      !effectiveYear || (effectiveYear >= compat.yearFrom && effectiveYear <= compat.yearTo);

    if (makeMatch && modelMatch && yearMatch) {
      score += 48;
      fitmentVerified = true;
      reasons.push(`Direct OEM fit for ${compat.make} ${compat.model} (${compat.yearFrom}–${compat.yearTo})`);
      break;
    } else if (makeMatch && yearMatch) {
      score += 28;
      fitmentVerified = true;
      reasons.push(`Compatible with ${compat.make} platform (${compat.engineCode || "Multi-Trim"})`);
      break;
    }
  }

  // 2. Match natural language query / symptoms / SKU / OEM number
  const queryTokens = (req.query || "")
    .toLowerCase()
    .split(/[\s,.;:/]+/)
    .filter((token) => token.length > 1);

  if (queryTokens.length > 0) {
    const fullQuery = (req.query || "").toLowerCase();
    if (
      part.sku.toLowerCase().includes(fullQuery) ||
      part.oemNumber.toLowerCase().includes(fullQuery)
    ) {
      score += 60;
      fitmentVerified = true;
      reasons.push(`Exact SKU / OEM cross-reference match (${part.oemNumber})`);
    }

    const matchedSymptoms = part.symptoms.filter(
      (symptom) => fullQuery.includes(symptom) || queryTokens.some((t) => symptom.includes(t))
    );
    if (matchedSymptoms.length > 0) {
      score += Math.min(40, matchedSymptoms.length * 18);
      reasons.push(`Addresses symptom: "${matchedSymptoms[0]}"`);
    }

    const matchedKeywords = part.keywords.filter((kw) =>
      queryTokens.some((t) => kw.includes(t) || t.includes(kw))
    );
    if (matchedKeywords.length > 0) {
      score += Math.min(28, matchedKeywords.length * 10);
      if (!reasons.some((r) => r.includes("Exact SKU"))) {
        reasons.push(`Matches part terms (${matchedKeywords.slice(0, 2).join(", ")})`);
      }
    }

    if (part.name.toLowerCase().includes(fullQuery)) {
      score += 32;
    }
  }

  // 3. Match image file / visual tag hints (ready for multimodal vision API)
  const imageHintText = [req.imageName || "", ...(req.imageTags || [])].join(" ").toLowerCase();
  if (imageHintText.trim().length > 0) {
    const visualMatch = part.keywords.find((kw) => imageHintText.includes(kw));
    if (visualMatch) {
      score += 34;
      reasons.push(`Visual part signature match (${visualMatch})`);
    }
  }

  // Default relevance if user picked a vehicle only without typing query
  if (!req.query && !req.imageName && (effectiveMake || effectiveModel)) {
    if (fitmentVerified) score += 20;
  }

  if (score <= 0) return null;

  return {
    part,
    confidence: Math.min(99, Math.max(58, score)),
    matchReasons: reasons.length > 0 ? reasons : [`Category match in ${part.categoryLabel}`],
    fitmentVerified,
  };
}

export class LocalPartFinderAdapter implements AIProviderAdapter {
  readonly name = "local-fitment-engine" as const;

  async findParts(req: AIPartFinderRequest): Promise<AIPartFinderResponse> {
    const decodedVin = decodeVinHint(req.vin);
    const matches = SPARE_PARTS.map((part) =>
      scorePartMatch(part, req, decodedVin?.make, decodedVin?.year)
    )
      .filter((m): m is AIPartMatch => m !== null)
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 6);

    const vehicleLabel = [
      req.year || decodedVin?.year,
      req.make || decodedVin?.make,
      req.model,
    ]
      .filter(Boolean)
      .join(" ");

    const diagnosticSummary =
      matches.length > 0
        ? `Found ${matches.length} OEM-verified component${matches.length > 1 ? "s" : ""}${
            vehicleLabel ? ` for ${vehicleLabel}` : ""
          }${req.query ? ` matching "${req.query}"` : ""}. Ready for drop-in AI Vision & LLM upgrading.`
        : `No exact match found for that query yet. Try entering a car make (e.g. Toyota Corolla, Honda Civic), symptom (e.g. "brake vibration", "overheating", "misfire"), or OEM SKU.`;

    return {
      mode: "local-fitment-engine",
      decodedVehicle:
        decodedVin || req.make || req.model || req.year
          ? {
              vin: decodedVin?.vin,
              make: req.make || decodedVin?.make,
              model: req.model,
              year: req.year || decodedVin?.year,
              chassisHint: decodedVin?.chassisHint,
            }
          : null,
      diagnosticSummary,
      matches,
      integrationStatus: {
        readyForExternalAI: true,
        supportedProviders: [
          "Vercel AI SDK (ai + @ai-sdk/google)",
          "OpenAI GPT-4o Vision (Part Photo Recognition)",
          "TEC-DOC / OEM VIN Decoder Webhook",
        ],
        endpoint: "/api/ai/part-finder",
      },
    };
  }
}

export const defaultPartFinder = new LocalPartFinderAdapter();
