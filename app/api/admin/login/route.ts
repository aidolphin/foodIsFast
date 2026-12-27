import { createToken } from "../../../../lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const username = String(body.username ?? "");
  const password = String(body.password ?? "");
  if (username !== (process.env.ADMIN_USERNAME || "admin") || password !== (process.env.ADMIN_PASSWORD || "Orico@2026#Admin")) {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }
  const token = await createToken();
  const headers = new Headers({ "Set-Cookie": `admin_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800` });
  return Response.json({ ok: true }, { headers });
}
