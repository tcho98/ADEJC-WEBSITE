import { NextRequest, NextResponse } from "next/server";
import { supabase, getSupabaseAdmin } from "@/lib/supabase";

// Public — utilisé par la page /blog et la page d'accueil
export async function GET() {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ articles: data });
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // enlève les accents
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Protégé par le middleware (cookie admin requis) — utilisé par /admin/articles
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { title, excerpt, content, image_url } = body;

  if (!title) {
    return NextResponse.json({ error: "Le titre est obligatoire" }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  const baseSlug = slugify(title);

  // Garantit un slug unique même si deux articles ont un titre proche
  let slug = baseSlug;
  let attempt = 0;
  while (true) {
    const { data: existing } = await admin
      .from("articles")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    if (!existing) break;
    attempt += 1;
    slug = `${baseSlug}-${attempt + 1}`;
  }

  const { data, error } = await admin
    .from("articles")
    .insert([
      {
        title,
        slug,
        excerpt: excerpt || "",
        content: content || "",
        image_url,
      },
    ])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ article: data });
}