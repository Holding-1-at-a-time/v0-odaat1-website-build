import type { MetadataRoute } from "next"
import { SERVICES } from "@/lib/constants"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://odaat1.com"

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/booking`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ]

  // Service pillar pages
  const servicePillarPages: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }))

  const landingPages: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${baseUrl}/landing/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.95, // High priority for conversion pages
  }))

  const neighborhoodLandingPages: MetadataRoute.Sitemap = [
    // Ceramic Coating neighborhood pages
    { service: "ceramic-coating", neighborhood: "stone-oak" },
    { service: "ceramic-coating", neighborhood: "alamo-heights" },
    { service: "ceramic-coating", neighborhood: "downtown" },
    // Paint Correction neighborhood pages
    { service: "paint-correction", neighborhood: "stone-oak" },
    { service: "paint-correction", neighborhood: "alamo-heights" },
    // Auto Detailing neighborhood pages
    { service: "auto-detailing", neighborhood: "medical-center" },
    { service: "auto-detailing", neighborhood: "northwest-side" },
    // Interior Deep Cleansing neighborhood pages
    { service: "interior-deep-cleansing", neighborhood: "stone-oak" },
  ].map((page) => ({
    url: `${baseUrl}/landing/${page.service}-${page.neighborhood}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9, // High priority for hyper-local targeting
  }))

  // Auto detailing cluster pages
  const autoDetailingClusters: MetadataRoute.Sitemap = ["paint-protection", "benefits", "booking"].map((slug) => ({
    url: `${baseUrl}/services/auto-detailing/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  // Ceramic coating cluster pages
  const ceramicCoatingClusters: MetadataRoute.Sitemap = ["what-is-ceramic-coating"].map((slug) => ({
    url: `${baseUrl}/services/ceramic-coating/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  // Paint correction cluster pages
  const paintCorrectionClusters: MetadataRoute.Sitemap = ["swirl-removal"].map((slug) => ({
    url: `${baseUrl}/services/paint-correction/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  return [
    ...staticPages,
    ...servicePillarPages,
    ...landingPages,
    ...neighborhoodLandingPages,
    ...autoDetailingClusters,
    ...ceramicCoatingClusters,
    ...paintCorrectionClusters,
  ]
}
