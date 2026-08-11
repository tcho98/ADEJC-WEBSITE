import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const cookie = req.cookies.get("adejc_admin_session")?.value;
  const valid = await verifySessionToken(cookie);

  // Protège la page du tableau de bord admin
  if (pathname.startsWith("/admin/events") && !valid) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  // Protège les écritures (ajout/suppression) sur l'API événements.
  // La lecture (GET) reste publique pour la page /events du site.
  if (pathname.startsWith("/api/events") && req.method !== "GET" && !valid) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/events/:path*", "/api/events/:path*"],
};
