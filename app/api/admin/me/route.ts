import { isAdmin } from "../../../../lib/auth";

export async function GET(request: Request) {
  return Response.json({ auth: await isAdmin(request.headers.get("cookie")) });
}
