export async function createToken() {
  const payload = JSON.stringify({ u: "admin", exp: Date.now() + 7 * 24 * 60 * 60 * 1000 });
  return btoa(payload);
}

export async function verifyToken(token?: string | null) {
  if (!token) return false;
  try {
    const data = JSON.parse(atob(token));
    return Boolean(data.u === "admin" && data.exp && data.exp > Date.now());
  } catch {
    return false;
  }
}

export function revokeToken(token: string) {}
export function isTokenRevoked(token: string): boolean { return false; }
