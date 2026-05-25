import { NextResponse } from "next/server";
import { searchPlaces } from "@/lib/places";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const query = String(body.query ?? "").trim();
    if (!query) {
      return NextResponse.json({ error: "query is required" }, { status: 400 });
    }

    const leads = await searchPlaces({
      query,
      minRating: typeof body.minRating === "number" ? body.minRating : 4.0,
      minReviews: typeof body.minReviews === "number" ? body.minReviews : 10,
      region: body.region ?? "th",
    });

    return NextResponse.json({ leads, count: leads.length });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
