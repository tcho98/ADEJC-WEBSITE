// Authentification simple par mot de passe partagé pour l'espace admin.
// Suffisant pour une petite équipe associative ; ce n'est pas un système
// multi-utilisateur avec comptes individuels.
//
// Le jeton de session inclut une date d'expiration signée : même si un
// jeton venait à fuiter, il cesse d'être valide après 7 jours.

const encoder = new TextEncoder();

function bufToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function getKey(secret: string) {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7; // 7 jours

export async function createSessionToken(): Promise<string> {
  const secret = process.env.ADMIN_SESSION_SECRET!;
  const key = await getKey(secret);
  const expiry = Date.now() + SESSION_DURATION_MS;
  const payload = String(expiry);
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return `${payload}.${bufToHex(sig)}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;

  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const expiry = Number(payload);
  if (!Number.isFinite(expiry) || Date.now() > expiry) return false;

  const secret = process.env.ADMIN_SESSION_SECRET!;
  const key = await getKey(secret);
  const expectedSig = bufToHex(
    await crypto.subtle.sign("HMAC", key, encoder.encode(payload))
  );

  return timingSafeEqual(sig, expectedSig);
}

// Comparaison en temps constant : évite qu'un attaquant devine le mot de
// passe (ou le jeton) caractère par caractère en mesurant le temps de
// réponse du serveur.
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}