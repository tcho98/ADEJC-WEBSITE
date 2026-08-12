import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { verifySessionToken } from "@/lib/auth";

// Ouverte à tous : n'importe quel visiteur peut s'inscrire depuis la page
// /contact. Volontairement PAS derrière le middleware admin (contrairement
// aux autres routes /api/*).
export async function POST(req: NextRequest) {
  const { name, email, phone, message } = await req.json();

  if (!name || typeof name !== "string") {
    return NextResponse.json({ error: "Le nom est obligatoire" }, { status: 400 });
  }
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return NextResponse.json({ error: "Une adresse email valide est obligatoire" }, { status: 400 });
  }
  if (!phone || typeof phone !== "string") {
    return NextResponse.json({ error: "Le numéro WhatsApp est obligatoire" }, { status: 400 });
  }
  if (!message || typeof message !== "string") {
    return NextResponse.json({ error: "Le message est obligatoire" }, { status: 400 });
  }

  const admin = getSupabaseAdmin();
  const { data, error } = await admin
    .from("members")
    .insert([
      {
        name: name.slice(0, 200),
        email: email.slice(0, 200),
        phone: phone.slice(0, 50),
        message: message.slice(0, 2000),
      },
    ])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // TODO (plus tard, une fois le nom de domaine acheté) : envoyer un email
  // de bienvenue via Resend ici. Voir lib/email.ts déjà préparé pour ça.

  return NextResponse.json({ member: data });
}

// Réservée à l'équipe : vérifie la session admin directement ici (cette
// route n'est pas listée dans le middleware, contrairement aux autres).
export async function GET(req: NextRequest) {
  const cookie = req.cookies.get("adejc_admin_session")?.value;
  const valid = await verifySessionToken(cookie);
  if (!valid) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const admin = getSupabaseAdmin();
  const { data, error } = await admin
    .from("members")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ members: data });
}