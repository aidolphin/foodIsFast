const secret = () => new TextEncoder().encode(process.env.ADMIN_SECRET || "orico-one-admin-secret");

const revokedTokens = new Set<string>();
const REVOCATION_WINDOW = 7 * 24 * 60 * 60 * 1000;

export function revokeToken(token: string) {
  revokedTokens.add(token);
  setTimeout(() => revokedTokens.delete(token), REVOCATION_WINDOW);
}

export function isTokenRevoked(token: string): boolean {
  return revokedTokens.has(token);
}

export async function createToken() {
  const payload = btoa(JSON.stringify({ u: "admin", exp: Date.now() + 7 * 24 * 60 * 60 * 1000 }));
  const key = await crypto.subtle.importKey("raw", secret(), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return `${payload}.${btoa(String.fromCharCode(...new Uint8Array(sig)))}`;
}

export async function verifyToken(token?: string | null) {
  if (!token) return false;
  if (isTokenRevoked(token)) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  try {
    const key = await crypto.subtle.importKey("raw", secret(), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("HMAC", key, Uint8Array.from(atob(sig)), new TextEncoder().encode(payload));
    if (!ok) return false;
    const data = JSON.parse(atob(payload));
    return Boolean(data.exp && data.exp > Date.now());
  } catch {
    return false;
  }
}
