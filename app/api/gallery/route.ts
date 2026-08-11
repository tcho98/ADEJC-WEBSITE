import { NextRequest, NextResponse } from "next/server";
import { supabase, getSupabaseAdmin } from "@/lib/supabase";

// Public — utilisé par la page /gallery
export async function GET() {
  const { data, error } = await supabase
    .from("gallery_photos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ photos: data });
}

// Protégé par le middleware (cookie admin requis) — utilisé par /admin/gallery
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { image_url, caption } = body;

  if (!image_url) {
    return NextResponse.json({ error: "L'image est obligatoire" }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  const { data, error } = await admin
    .from("gallery_photos")
    .insert([{ image_url, caption: caption || "" }])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ photo: data });
}