import { NextRequest, NextResponse } from "next/server";
import { supabase, getSupabaseAdmin } from "@/lib/supabase";

// Public — utilisé par la page /events et la page d'accueil
export async function GET() {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("event_date", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ events: data });
}

// Protégé par le middleware (cookie admin requis) — utilisé par /admin/events
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { title, description, location, event_date, image_url } = body;

  if (!title || !event_date) {
    return NextResponse.json({ error: "Le titre et la date sont obligatoires" }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  const { data, error } = await admin
    .from("events")
    .insert([{ title, description, location, event_date, image_url }])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ event: data });
}
