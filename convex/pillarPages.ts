import { query, mutation } from "./_generated/server"
import { v } from "convex/values"

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const page = await ctx.db
      .query("pillarPages")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first()
    return page
  },
})

export const getAll = query({
  handler: async (ctx) => {
    return await ctx.db.query("pillarPages").collect()
  },
})

export const create = mutation({
  args: {
    slug: v.string(),
    serviceName: v.string(),
    title: v.string(),
    metaDescription: v.string(),
    content: v.string(),
    keywords: v.array(v.string()),
    heroImage: v.optional(v.string()),
    estimatedPrice: v.optional(v.string()),
    serviceAreas: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const pageId = await ctx.db.insert("pillarPages", {
      ...args,
    })
    return pageId
  },
})
