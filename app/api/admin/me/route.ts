import { verifyToken } from "../../../../lib/auth";

export async function GET(request: Request) {
  const auth = request.headers.get("authorization");
  const token = auth?.startsWith("Bearer ") ? auth.slice(7) : null;
  return Response.json({ auth: await verifyToken(token) });
}
