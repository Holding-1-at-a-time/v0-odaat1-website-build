import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

export default defineSchema({
  // Pillar pages (main service pages)
  pillarPages: defineTable({
    slug: v.string(),
    serviceName: v.string(),
    title: v.string(),
    metaDescription: v.string(),
    content: v.string(),
    keywords: v.array(v.string()),
    heroImage: v.optional(v.string()),
    estimatedPrice: v.optional(v.string()),
    serviceAreas: v.array(v.string()),
  }).index("by_slug", ["slug"]),

  // Cluster pages (subtopic pages)
  clusterPages: defineTable({
    slug: v.string(),
    pillarPageId: v.id("pillarPages"),
    title: v.string(),
    metaDescription: v.string(),
    content: v.string(),
    keywords: v.array(v.string()),
    relatedClusterIds: v.optional(v.array(v.id("clusterPages"))),
  })
    .index("by_slug", ["slug"])
    .index("by_pillar", ["pillarPageId"]),

  // Bookings
  bookings: defineTable({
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
    status: v.string(), // "pending" | "confirmed" | "completed" | "cancelled"
    createdAt: v.number(),
  })
    .index("by_status", ["status"])
    .index("by_date", ["scheduledDate"]),

  // Reviews
  reviews: defineTable({
    serviceSlug: v.optional(v.string()),
    customerName: v.string(),
    rating: v.number(),
    comment: v.string(),
    location: v.optional(v.string()),
    verified: v.boolean(),
    createdAt: v.number(),
  })
    .index("by_service", ["serviceSlug"])
    .index("by_rating", ["rating"]),

  // Service areas
  serviceAreas: defineTable({
    name: v.string(),
    slug: v.string(),
    description: v.string(),
    travelTime: v.string(),
    zipCodes: v.array(v.string()),
  }).index("by_slug", ["slug"]),

  // Leads from landing pages
  leads: defineTable({
    serviceSlug: v.string(),
    serviceName: v.optional(v.string()),
    customerName: v.string(),
    customerEmail: v.string(),
    customerPhone: v.string(),
    vehicleType: v.string(),
    message: v.optional(v.string()),
    source: v.string(), // "landing_page" | "contact_form" | "booking_form"
    status: v.string(), // "new" | "contacted" | "converted" | "lost"
    createdAt: v.number(),
  })
    .index("by_service", ["serviceSlug"])
    .index("by_status", ["status"])
    .index("by_created", ["createdAt"]),
})
