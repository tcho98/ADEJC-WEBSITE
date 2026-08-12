import { NextRequest, NextResponse } from "next/server";
import { supabase, getSupabaseAdmin } from "@/lib/supabase";

// Public — utilisé par la page /about
export async function GET() {
  const { data, error } = await supabase
    .from("mentors")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ mentors: data });
}

// Protégé par le middleware (cookie admin requis) — utilisé par /admin/mentors
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, role, bio, photo_url } = body;

  if (!name) {
    return NextResponse.json({ error: "Le nom est obligatoire" }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  const { data, error } = await admin
    .from("mentors")
    .insert([{ name, role: role || "", bio: bio || "", photo_url }])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ mentor: data });
}