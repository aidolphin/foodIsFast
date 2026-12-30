import { createToken } from "../../../../lib/auth";

const loginAttempts = new Map<string, { count: number; firstAttempt: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000;
const MAX_ATTEMPTS = 5;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const record = loginAttempts.get(ip);
  if (!record) {
    loginAttempts.set(ip, { count: 1, firstAttempt: now });
    return { allowed: true };
  }
  if (now - record.firstAttempt > RATE_LIMIT_WINDOW) {
    loginAttempts.set(ip, { count: 1, firstAttempt: now });
    return { allowed: true };
  }
  if (record.count >= MAX_ATTEMPTS) {
    const retryAfter = Math.ceil((record.firstAttempt + RATE_LIMIT_WINDOW - now) / 1000);
    return { allowed: false, retryAfter: Math.max(retryAfter, 1) };
  }
  record.count++;
  return { allowed: true };
}

const secureHeaders: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
};

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return Response.json(
      { error: "Too many login attempts. Try again later." },
      { status: 429, headers: { ...secureHeaders, "Retry-After": String(limit.retryAfter) } }
    );
  }

  const body = await request.json().catch(() => ({}));
  const username = String(body.username ?? "");
  const password = String(body.password ?? "");

  if (username !== (process.env.ADMIN_USERNAME || "admin") || password !== (process.env.ADMIN_PASSWORD || "Orico@2026#Admin")) {
    loginAttempts.set(ip, { count: (loginAttempts.get(ip)?.count || 0) + 1, firstAttempt: loginAttempts.get(ip)?.firstAttempt || Date.now() });
    return Response.json({ error: "Invalid credentials" }, { status: 401, headers: secureHeaders });
  }

  loginAttempts.delete(ip);
  const token = await createToken();
  return Response.json({ ok: true, token }, { headers: secureHeaders });
}
