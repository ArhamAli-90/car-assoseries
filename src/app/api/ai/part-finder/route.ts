import { NextRequest, NextResponse } from "next/server";
import { defaultPartFinder } from "@/lib/ai/part-finder";
import { AIPartFinderRequest } from "@/types/parts";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AIPartFinderRequest;

    // Future AI SDK upgrade hook:
    // When `process.env.GOOGLE_GENERATIVE_AI_API_KEY` or `OPENAI_API_KEY` is configured,
    // swap or augment `defaultPartFinder` with `generateObject()` from Vercel AI SDK (`ai`)
    // to parse unstructured mechanic notes, voice transcripts, or spare-part photos.
    const result = await defaultPartFinder.findParts({
      query: body.query?.slice(0, 240),
      vin: body.vin?.slice(0, 24),
      make: body.make?.slice(0, 60),
      model: body.model?.slice(0, 60),
      year: typeof body.year === "number" ? body.year : undefined,
      category: body.category ?? "all",
      imageName: body.imageName?.slice(0, 120),
      imageTags: Array.isArray(body.imageTags) ? body.imageTags.slice(0, 8) : undefined,
    });

    return NextResponse.json(result, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Invalid AI Part Finder payload" },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "ready",
    mode: "local-fitment-engine",
    futureIntegration:
      "Set OPENAI_API_KEY or GOOGLE_GENERATIVE_AI_API_KEY and plug into src/lib/ai/part-finder.ts",
  });
}
