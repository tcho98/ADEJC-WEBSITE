import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const cookie = req.cookies.get("adejc_admin_session")?.value;
  const valid = await verifySessionToken(cookie);

  // Protège la page du tableau de bord admin
  if (
    (pathname.startsWith("/admin/events") || pathname.startsWith("/admin/gallery")) &&
    !valid
  ) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  // Protège les écritures (ajout/suppression) sur les API événements et galerie.
  // La lecture (GET) reste publique pour les pages /events et /gallery du site.
  if (
    (pathname.startsWith("/api/events") || pathname.startsWith("/api/gallery")) &&
    req.method !== "GET" &&
    !valid
  ) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/events/:path*",
    "/admin/gallery/:path*",
    "/api/events/:path*",
    "/api/gallery/:path*",
  ],
};