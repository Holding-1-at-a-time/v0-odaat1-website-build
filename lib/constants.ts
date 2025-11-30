export const BUSINESS_INFO = {
  name: "One Detail At A Time LLC",
  tagline: "Professional Auto Detailing San Antonio",
  address: "11692 Bricken Circle, San Antonio, TX 78233",
  phone: "(726) 207-1007",
  email: "rromerojr1@gmail.com",
  coordinates: { lat: 29.6199, lng: -98.4738 },
  established: 2019,
  serviceRadius: "25 miles",
  certifications: ["IDA Certified"],
  reviewCount: 28,
  averageRating: 5.0,
} as const

export const SERVICE_AREAS = [
  "Stone Oak",
  "Alamo Heights",
  "North Side",
  "Medical Center",
  "Northwest Side",
  "Northeast Side",
  "Downtown",
  "Terrell Hills",
  "Castle Hills",
  "Olmos Park",
] as const

export const SERVICES = [
  {
    slug: "auto-detailing",
    name: "Auto Detailing",
    shortDescription: "Complete interior and exterior detailing",
    price: "Starting at $150",
  },
  {
    slug: "ceramic-coating",
    name: "Ceramic Coating",
    shortDescription: "Long-lasting paint protection",
    price: "Starting at $600",
  },
  {
    slug: "paint-correction",
    name: "Paint Correction",
    shortDescription: "Remove swirls, scratches, and oxidation",
    price: "Starting at $350",
  },
  {
    slug: "interior-deep-cleansing",
    name: "Interior Deep Cleansing",
    shortDescription: "Deep cleaning for upholstery and surfaces",
    price: "Starting at $120",
  },
  {
    slug: "exterior-hand-wash",
    name: "Exterior Hand Wash & Sealant",
    shortDescription: "Premium hand wash with sealant protection",
    price: "Starting at $75",
  },
  {
    slug: "headlight-restoration",
    name: "Headlight Restoration",
    shortDescription: "Restore clarity and brightness",
    price: "Starting at $80",
  },
  {
    slug: "engine-detailing",
    name: "Engine Detailing",
    shortDescription: "Professional engine bay cleaning",
    price: "Starting at $100",
  },
] as const
