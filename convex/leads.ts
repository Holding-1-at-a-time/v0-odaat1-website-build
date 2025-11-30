import { v } from "convex/values"
import { mutation, query } from "./_generated/server"

// Create a new lead from landing page
export const create = mutation({
  args: {
    serviceSlug: v.string(),
    serviceName: v.optional(v.string()),
    customerName: v.string(),
    customerEmail: v.string(),
    customerPhone: v.string(),
    vehicleType: v.string(),
    message: v.optional(v.string()),
    source: v.string(),
  },
  handler: async (ctx, args) => {
    const leadId = await ctx.db.insert("leads", {
      ...args,
      status: "new",
      createdAt: Date.now(),
    })
    return leadId
  },
})

// Get all leads
export const getAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("leads").order("desc").collect()
  },
})

// Get leads by service
export const getByService = query({
  args: { serviceSlug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("leads")
      .withIndex("by_service", (q) => q.eq("serviceSlug", args.serviceSlug))
      .order("desc")
      .collect()
  },
})

// Get leads by status
export const getByStatus = query({
  args: { status: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("leads")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .order("desc")
      .collect()
  },
})

// Update lead status
export const updateStatus = mutation({
  args: {
    leadId: v.id("leads"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.leadId, {
      status: args.status,
    })
  },
})
