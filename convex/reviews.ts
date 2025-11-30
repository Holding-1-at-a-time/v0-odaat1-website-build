import { query, mutation } from "./_generated/server"
import { v } from "convex/values"

export const getAll = query({
  handler: async (ctx) => {
    return await ctx.db.query("reviews").order("desc").collect()
  },
})

export const getByService = query({
  args: { serviceSlug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("reviews")
      .withIndex("by_service", (q) => q.eq("serviceSlug", args.serviceSlug))
      .collect()
  },
})

export const getAverageRating = query({
  handler: async (ctx) => {
    const reviews = await ctx.db.query("reviews").collect()
    if (reviews.length === 0) return 5
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0)
    return sum / reviews.length
  },
})

export const create = mutation({
  args: {
    serviceSlug: v.optional(v.string()),
    customerName: v.string(),
    rating: v.number(),
    comment: v.string(),
    location: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const reviewId = await ctx.db.insert("reviews", {
      ...args,
      verified: false,
      createdAt: Date.now(),
    })
    return reviewId
  },
})
