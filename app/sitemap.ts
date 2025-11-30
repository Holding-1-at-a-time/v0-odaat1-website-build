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
    ...autoDetailingClusters,
    ...ceramicCoatingClusters,
    ...paintCorrectionClusters,
  ]
}
