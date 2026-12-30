import { getDb } from "../../../db";
import { foods } from "../../../db/schema";
import { verifyToken } from "../../../lib/auth";
import { defaultFoods } from "../../../lib/foods";

const headers = { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Referrer-Policy": "no-referrer" };

function getToken(request: Request) {
  const auth = request.headers.get("authorization");
  return auth?.startsWith("Bearer ") ? auth.slice(7) : null;
}

export async function GET() {
  try {
    const db = getDb();
    const rows = await db.select().from(foods).orderBy(foods.id);
    return Response.json({ foods: rows }, { headers });
  } catch {
    return Response.json({ foods: defaultFoods }, { headers, status: 200 });
  }
}

export async function POST(request: Request) {
  if (!(await verifyToken(getToken(request)))) return Response.json({ error: "Unauthorized" }, { status: 401, headers });
  const body = await request.json().catch(() => ({}));
  if (!body.name || !body.category || body.price === undefined) return Response.json({ error: "name, category and price are required" }, { status: 400, headers });
  try {
    const db = getDb();
    const [item] = await db.insert(foods).values({
      name: String(body.name),
      category: String(body.category),
      price: Number(body.price),
      note: body.note ? String(body.note) : null,
      image: body.image ? String(body.image) : null,
      description: body.description ? String(body.description) : null,
      ingredients: body.ingredients ? String(body.ingredients) : null,
    }).returning();
    return Response.json({ item }, { status: 201, headers });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500, headers });
  }
}

export async function PATCH(request: Request) {
  if (!(await verifyToken(getToken(request)))) return Response.json({ error: "Unauthorized" }, { status: 401, headers });
  const body = await request.json().catch(() => ({}));
  const id = Number(body.id);
  if (!id) return Response.json({ error: "id is required" }, { status: 400, headers });
  try {
    const db = getDb();
    const [item] = await db.update(foods).set({
      name: body.name !== undefined ? String(body.name) : undefined,
      category: body.category !== undefined ? String(body.category) : undefined,
      price: body.price !== undefined ? Number(body.price) : undefined,
      note: body.note !== undefined ? String(body.note) : null,
      image: body.image !== undefined ? String(body.image) : null,
      description: body.description !== undefined ? String(body.description) : null,
      ingredients: body.ingredients !== undefined ? String(body.ingredients) : null,
    }).where(foods.id === id).returning();
    return Response.json({ item }, { headers });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500, headers });
  }
}

export async function DELETE(request: Request) {
  if (!(await verifyToken(getToken(request)))) return Response.json({ error: "Unauthorized" }, { status: 401, headers });
  const body = await request.json().catch(() => ({}));
  const id = Number(body.id);
  if (!id) return Response.json({ error: "id is required" }, { status: 400, headers });
  try {
    const db = getDb();
    await db.delete(foods).where(foods.id === id);
    return Response.json({ ok: true }, { headers });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Failed" }, { status: 500, headers });
  }
}
