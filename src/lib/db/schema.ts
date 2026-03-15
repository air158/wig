import {
  pgTable,
  serial,
  text,
  varchar,
  boolean,
  integer,
  timestamp,
  decimal,
} from "drizzle-orm/pg-core";

export const wigs = pgTable("wigs", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  nameZh: varchar("name_zh", { length: 255 }),
  nameMi: varchar("name_mi", { length: 255 }),
  description: text("description"),
  descriptionZh: text("description_zh"),
  descriptionMi: text("description_mi"),
  imageUrl: text("image_url").notNull(),
  category: varchar("category", { length: 100 }).notNull().default("general"),
  price: decimal("price", { precision: 10, scale: 2 }),
  purchaseUrl: text("purchase_url"),
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const analytics = pgTable("analytics", {
  id: serial("id").primaryKey(),
  event: varchar("event", { length: 50 }).notNull(),
  wigId: integer("wig_id"),
  locale: varchar("locale", { length: 10 }),
  userAgent: text("user_agent"),
  referrer: text("referrer"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Wig = typeof wigs.$inferSelect;
export type NewWig = typeof wigs.$inferInsert;
export type AnalyticsEvent = typeof analytics.$inferSelect;
export type NewAnalyticsEvent = typeof analytics.$inferInsert;
