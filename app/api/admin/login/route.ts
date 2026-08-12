import { NextRequest, NextResponse } from "next/server";
import { createSessionToken, timingSafeEqual } from "@/lib/auth";

// Ralentit volontairement chaque tentative (réussie ou non) pour limiter
// les attaques par force brute sur le mot de passe admin.
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(req: NextRequest) {
  await delay(800);

  const { password } = await req.json();
  const adminPassword = process.env.ADMIN_PASSWORD || "";

  const valid =
    typeof password === "string" &&
    password.length > 0 &&
    timingSafeEqual(password, adminPassword);

  if (!valid) {
    return NextResponse.json({ error: "Mot de passe incorrect" }, { status: 401 });
  }

  const token = await createSessionToken();
  const res = NextResponse.json({ ok: true });
  res.cookies.set("adejc_admin_session", token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 jours
  });
  return res;
}