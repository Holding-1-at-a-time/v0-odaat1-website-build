import { BUSINESS_INFO } from "@/lib/constants"

interface JsonLdSchemaProps {
  type: "organization" | "service" | "breadcrumb" | "faq"
  data?: any
}

export function JsonLdSchema({ type, data }: JsonLdSchemaProps) {
  let schema = {}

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
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS_INFO.address.street,
          addressLocality: BUSINESS_INFO.address.city,
          addressRegion: BUSINESS_INFO.address.state,
          postalCode: BUSINESS_INFO.address.zip,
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
          ratingValue: "5.0",
          reviewCount: "28",
          bestRating: "5",
          worstRating: "5",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "09:00",
            closes: "15:00",
          },
        ],
        sameAs: ["https://www.facebook.com/onedetailatatime", "https://www.instagram.com/onedetailatatime"],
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
            streetAddress: BUSINESS_INFO.address.street,
            addressLocality: BUSINESS_INFO.address.city,
            addressRegion: BUSINESS_INFO.address.state,
            postalCode: BUSINESS_INFO.address.zip,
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
