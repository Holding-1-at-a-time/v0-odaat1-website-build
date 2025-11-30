import { query, mutation } from "./_generated/server"
import { v } from "convex/values"

export const create = mutation({
  args: {
    serviceSlug: v.string(),
    serviceName: v.string(),
    customerName: v.string(),
    customerEmail: v.string(),
    customerPhone: v.string(),
    vehicleType: v.optional(v.string()),
    scheduledDate: v.string(),
    scheduledTime: v.string(),
    address: v.optional(v.string()),
    neighborhood: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const bookingId = await ctx.db.insert("bookings", {
      ...args,
      status: "pending",
      createdAt: Date.now(),
    })
    return bookingId
  },
})

export const getByStatus = query({
  args: { status: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("bookings")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .collect()
  },
})
