import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  wishes: defineTable({
    guestName: v.string(),
    status: v.union(v.literal("hadir"), v.literal("berhalangan")),
    guestCount: v.number(),
    message: v.string(),
    createdAt: v.number(),
  }).index("by_createdAt", ["createdAt"]),

  wishStats: defineTable({
    key: v.literal("global"),
    totalWishes: v.number(),
    attendingCount: v.number(),
    totalHeadcount: v.number(),
    absentCount: v.number(),
  }).index("by_key", ["key"]),
});
