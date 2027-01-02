export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const username = String(body.username ?? "");
  const password = String(body.password ?? "");

  if (username !== "admin" || password !== "Orico@2026#Admin") {
    return Response.json({ error: "Invalid credentials" }, { status: 401, headers: { "Content-Type": "application/json" } });
  }

  const token = await createToken();
  return Response.json({ ok: true, token }, { headers: { "Content-Type": "application/json" } });
}