import { revokeToken } from "../../../../lib/auth";

const secureHeaders: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
};

export async function POST(request: Request) {
  const auth = request.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  if (token) revokeToken(token);
  return Response.json({ ok: true }, { headers: secureHeaders });
}
