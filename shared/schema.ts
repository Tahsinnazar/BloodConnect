import { pgTable, text, serial, integer, boolean, timestamp, varchar, jsonb, index } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for authentication
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  phone: text("phone").notNull(),
  bloodType: text("blood_type").notNull(), // A+, A-, B+, B-, AB+, AB-, O+, O-
  age: integer("age").notNull(),
  location: text("location").notNull(),
  isDonor: boolean("is_donor").default(true),
  isAvailable: boolean("is_available").default(true),
  lastDonation: timestamp("last_donation"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const bloodRequests = pgTable("blood_requests", {
  id: serial("id").primaryKey(),
  requesterId: integer("requester_id").notNull(),
  patientName: text("patient_name").notNull(),
  bloodType: text("blood_type").notNull(),
  quantity: integer("quantity").notNull(), // number of bags
  urgency: text("urgency").notNull(), // URGENT, HIGH, MEDIUM, LOW
  hospital: text("hospital").notNull(),
  location: text("location").notNull(),
  requiredBy: timestamp("required_by").notNull(),
  description: text("description"),
  status: text("status").default("active"), // active, fulfilled, expired
  contactPhone: text("contact_phone").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const donations = pgTable("donations", {
  id: serial("id").primaryKey(),
  donorId: integer("donor_id").notNull(),
  requestId: integer("request_id"),
  bloodType: text("blood_type").notNull(),
  quantity: integer("quantity").notNull(),
  hospital: text("hospital").notNull(),
  donationDate: timestamp("donation_date").notNull(),
  status: text("status").default("completed"), // scheduled, completed, cancelled
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  bloodRequests: many(bloodRequests),
  donations: many(donations),
}));

export const bloodRequestsRelations = relations(bloodRequests, ({ one }) => ({
  requester: one(users, {
    fields: [bloodRequests.requesterId],
    references: [users.id],
  }),
}));

export const donationsRelations = relations(donations, ({ one }) => ({
  donor: one(users, {
    fields: [donations.donorId],
    references: [users.id],
  }),
  request: one(bloodRequests, {
    fields: [donations.requestId],
    references: [bloodRequests.id],
  }),
}));

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertBloodRequestSchema = createInsertSchema(bloodRequests).omit({
  id: true,
  createdAt: true,
});

export const insertDonationSchema = createInsertSchema(donations).omit({
  id: true,
  createdAt: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type BloodRequest = typeof bloodRequests.$inferSelect;
export type InsertBloodRequest = z.infer<typeof insertBloodRequestSchema>;
export type Donation = typeof donations.$inferSelect;
export type InsertDonation = z.infer<typeof insertDonationSchema>;
