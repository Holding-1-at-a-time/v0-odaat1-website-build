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
  args: {
    paginationOpts: v.optional(
      v.object({
        numItems: v.number(),
        cursor: v.union(v.string(), v.null()),
      }),
    ),
  },
  handler: async (ctx, args) => {
    // Check if user is authenticated
    const identity = await ctx.auth.getUserIdentity()
    if (!identity) {
      throw new Error("Unauthorized: Authentication required to access leads")
    }

    // Optional: Add role-based authorization
    // const userRole = identity.role
    // if (userRole !== "admin" && userRole !== "manager") {
    //   throw new Error("Forbidden: Insufficient permissions to access leads")
    // }

    // Return paginated results (default 50 items)
    const numItems = args.paginationOpts?.numItems ?? 50
    return await ctx.db
      .query("leads")
      .order("desc")
      .paginate(args.paginationOpts || { numItems, cursor: null })
  },
})

// Get leads by service
export const getByService = query({
  args: {
    serviceSlug: v.string(),
    paginationOpts: v.optional(
      v.object({
        numItems: v.number(),
        cursor: v.union(v.string(), v.null()),
      }),
    ),
  },
  handler: async (ctx, args) => {
    // Check authentication
    const identity = await ctx.auth.getUserIdentity()
    if (!identity) {
      throw new Error("Unauthorized: Authentication required to access leads")
    }

    const numItems = args.paginationOpts?.numItems ?? 50
    return await ctx.db
      .query("leads")
      .withIndex("by_service", (q) => q.eq("serviceSlug", args.serviceSlug))
      .order("desc")
      .paginate(args.paginationOpts || { numItems, cursor: null })
  },
})

// Get leads by status
export const getByStatus = query({
  args: {
    status: v.string(),
    paginationOpts: v.optional(
      v.object({
        numItems: v.number(),
        cursor: v.union(v.string(), v.null()),
      }),
    ),
  },
  handler: async (ctx, args) => {
    // Check authentication
    const identity = await ctx.auth.getUserIdentity()
    if (!identity) {
      throw new Error("Unauthorized: Authentication required to access leads")
    }

    const numItems = args.paginationOpts?.numItems ?? 50
    return await ctx.db
      .query("leads")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .order("desc")
      .paginate(args.paginationOpts || { numItems, cursor: null })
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
