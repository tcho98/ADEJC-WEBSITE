import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

// Protégé par le middleware (cookie admin requis)
export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "Aucun fichier reçu" }, { status: 400 });
  }

  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "Seules les images sont acceptées" }, { status: 400 });
  }

  const MAX_SIZE = 8 * 1024 * 1024; // 8 Mo
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: "Image trop lourde (8 Mo maximum)" }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  const ext = file.name.split(".").pop() || "jpg";
  const filename = `${crypto.randomUUID()}.${ext}`;
  const arrayBuffer = await file.arrayBuffer();

  const { error } = await admin.storage
    .from("article-images")
    .upload(filename, arrayBuffer, { contentType: file.type });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data } = admin.storage.from("article-images").getPublicUrl(filename);
  return NextResponse.json({ url: data.publicUrl });
}