import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const foods = sqliteTable("foods", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  category: text("category").notNull(),
  price: integer("price").notNull(),
  note: text("note"),
  image: text("image"),
  description: text("description"),
  ingredients: text("ingredients"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
