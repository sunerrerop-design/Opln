import { NextResponse } from "next/server";
import { getSupabase, SavedLead } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const sb = getSupabase();
  if (!sb) return NextResponse.json({ leads: [], unconfigured: true });

  const { data, error } = await sb
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ leads: data ?? [] });
}

export async function POST(req: Request) {
  const sb = getSupabase();
  if (!sb) {
    return NextResponse.json(
      { error: "Supabase ยังไม่ได้ตั้งค่า — เซ็ต ENV ก่อน" },
      { status: 500 }
    );
  }

  const lead = (await req.json()) as Partial<SavedLead>;
  if (!lead.place_id || !lead.name) {
    return NextResponse.json(
      { error: "place_id and name are required" },
      { status: 400 }
    );
  }

  const { data, error } = await sb
    .from("leads")
    .upsert(
      {
        place_id: lead.place_id,
        name: lead.name,
        address: lead.address ?? "",
        phone: lead.phone ?? null,
        rating: lead.rating ?? null,
        review_count: lead.review_count ?? null,
        maps_uri: lead.maps_uri ?? "",
        status: lead.status ?? "new",
        notes: lead.notes ?? null,
      },
      { onConflict: "place_id" }
    )
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ lead: data });
}

export async function PATCH(req: Request) {
  const sb = getSupabase();
  if (!sb) return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });

  const { id, ...patch } = (await req.json()) as { id: string } & Partial<SavedLead>;
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  const { data, error } = await sb
    .from("leads")
    .update(patch)
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ lead: data });
}
