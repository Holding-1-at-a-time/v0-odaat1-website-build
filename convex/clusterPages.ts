import { query, mutation } from "./_generated/server"
import { v } from "convex/values"

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const page = await ctx.db
      .query("clusterPages")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first()
    return page
  },
})

export const getByPillar = query({
  args: { pillarId: v.id("pillarPages") },
  handler: async (ctx, args) => {
    const clusters = await ctx.db
      .query("clusterPages")
      .withIndex("by_pillar", (q) => q.eq("pillarPageId", args.pillarId))
      .collect()
    return clusters
  },
})

export const create = mutation({
  args: {
    slug: v.string(),
    pillarPageId: v.id("pillarPages"),
    title: v.string(),
    metaDescription: v.string(),
    content: v.string(),
    keywords: v.array(v.string()),
    relatedClusterIds: v.optional(v.array(v.id("clusterPages"))),
  },
  handler: async (ctx, args) => {
    const pageId = await ctx.db.insert("clusterPages", {
      ...args,
    })
    return pageId
  },
})
