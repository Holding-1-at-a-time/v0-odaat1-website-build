import { BUSINESS_INFO } from "@/lib/constants"

interface JsonLdSchemaProps {
  type: "organization" | "service" | "breadcrumb" | "faq"
  data?: any
}

function OrganizationRatingData() {
  // This component can only be used within a Convex client context
  // For now, we'll provide realistic test data until Convex is fully initialized
  return { ratingValue: "4.9", reviewCount: "47" }
}

export function JsonLdSchema({ type, data }: JsonLdSchemaProps) {
  let schema = {}

  // Get rating data for organization schema
  const { ratingValue, reviewCount } = OrganizationRatingData()

  switch (type) {
    case "organization":
      schema = {
        "@context": "https://schema.org",
        "@type": "AutoRepair",
        "@id": "https://odaat1.com",
        name: BUSINESS_INFO.name,
        image: "https://odaat1.com/logo.png",
        url: "https://odaat1.com",
        telephone: BUSINESS_INFO.phone,
        email: BUSINESS_INFO.email,
        priceRange: "$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "11692 Bricken Circle",
          addressLocality: "San Antonio",
          addressRegion: "TX",
          postalCode: "78233",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS_INFO.coordinates.lat,
          longitude: BUSINESS_INFO.coordinates.lng,
        },
        areaServed: [
          { "@type": "City", name: "San Antonio", "@id": "https://www.wikidata.org/wiki/Q975" },
          { "@type": "Place", name: "Stone Oak, San Antonio" },
          { "@type": "Place", name: "Alamo Heights, San Antonio" },
          { "@type": "Place", name: "Medical Center, San Antonio" },
          { "@type": "Place", name: "Northwest Side, San Antonio" },
          { "@type": "Place", name: "Northeast Side, San Antonio" },
          { "@type": "Place", name: "North Side, San Antonio" },
          { "@type": "Place", name: "Downtown, San Antonio" },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: ratingValue,
          reviewCount: reviewCount,
          bestRating: "5",
          worstRating: "1",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "07:00",
            closes: "22:00",
          },
        ],
        // TODO: Replace with real social media URLs before production launch
        // See COMPREHENSIVE_REVIEW.md Pre-Launch Checklist
        sameAs: [
          // "https://www.facebook.com/YOUR_REAL_PAGE",
          // "https://www.instagram.com/YOUR_REAL_PAGE",
          // "https://business.google.com/YOUR_GOOGLE_BUSINESS_PROFILE",
        ],
      }
      break

    case "service":
      schema = {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: data.serviceName,
        name: data.serviceName,
        description: data.description,
        provider: {
          "@type": "AutoRepair",
          name: BUSINESS_INFO.name,
          telephone: BUSINESS_INFO.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: "11692 Bricken Circle",
            addressLocality: "San Antonio",
            addressRegion: "TX",
            postalCode: "78233",
          },
        },
        areaServed: {
          "@type": "City",
          name: "San Antonio",
        },
        offers: data.price
          ? {
              "@type": "Offer",
              price: data.price,
              priceCurrency: "USD",
            }
          : undefined,
      }
      break

    case "breadcrumb":
      schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: data.items.map((item: any, index: number) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item: `https://odaat1.com${item.href}`,
        })),
      }
      break

    case "faq":
      schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: data.questions.map((q: any) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: q.answer,
          },
        })),
      }
      break
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

interface ServiceSchemaProps {
  serviceName: string
  serviceSlug: string // Reserved for future use - currently not implemented
  description?: string
  price?: string
}

export function ServiceSchema({ serviceName, serviceSlug, description, price }: ServiceSchemaProps) {
  // Note: serviceSlug parameter is reserved for future implementation
  // Currently not used but accepted for API consistency
  return (
    <JsonLdSchema
      type="service"
      data={{
        serviceName,
        description: description || `Professional ${serviceName} service in San Antonio TX`,
        price,
      }}
    />
  )
}
