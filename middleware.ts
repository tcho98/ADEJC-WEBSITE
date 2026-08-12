import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const cookie = req.cookies.get("adejc_admin_session")?.value;
  const valid = await verifySessionToken(cookie);

  const protectedAdminPrefixes = [
    "/admin/events",
    "/admin/gallery",
    "/admin/mentors",
    "/admin/articles",
    "/admin/members",
  ];
  const protectedApiPrefixes = [
    "/api/events",
    "/api/gallery",
    "/api/mentors",
    "/api/articles",
    // /api/members n'est PAS ici : cette route vérifie elle-même la
    // session admin (uniquement pour GET/DELETE), car son POST doit
    // rester accessible à tous les visiteurs (formulaire d'inscription).
  ];

  // Protège les pages du tableau de bord admin
  if (protectedAdminPrefixes.some((p) => pathname.startsWith(p)) && !valid) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  // Protège les écritures (ajout/suppression) sur les API.
  // La lecture (GET) reste publique pour les pages correspondantes du site.
  if (
    protectedApiPrefixes.some((p) => pathname.startsWith(p)) &&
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
    "/admin/mentors/:path*",
    "/admin/articles/:path*",
    "/admin/members/:path*",
    "/api/events/:path*",
    "/api/gallery/:path*",
    "/api/mentors/:path*",
    "/api/articles/:path*",
  ],
};