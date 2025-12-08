import { HeroWithForm } from "@/components/landing/hero-with-form"
import { LocationSpecificContent } from "@/components/landing/location-specific-content"
import { TrustBadges } from "@/components/landing/trust-badges"
import { BeforeAfterGallery } from "@/components/landing/before-after-gallery"
import { ServiceCalculator } from "@/components/landing/service-calculator"
import { RelatedServices } from "@/components/landing/related-services"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { FAQSection } from "@/components/landing/faq-section"
import { StickyCTA } from "@/components/landing/sticky-cta"
import { ConversionTracking } from "@/components/landing/conversion-tracking"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Paint Correction Northwest Side San Antonio | Remove Swirls",
  description:
    "Professional paint correction on Northwest Side. Remove swirls, scratches, oxidation. Valet service. IDA certified. Call (726) 207-1007",
  keywords: [
    "paint correction northwest side",
    "swirl removal 78249",
    "paint polishing medical center",
    "scratch removal northwest sa",
  ],
}

const processSteps = [
  { step: 1, title: "Paint Inspection", description: "Assess defects with specialized lighting" },
  { step: 2, title: "Decontamination", description: "Wash, clay bar, and iron remover treatment" },
  { step: 3, title: "Thickness Measurement", description: "Ensure safe correction limits" },
  { step: 4, title: "Multi-Stage Correction", description: "Progressive polishing to remove defects" },
  { step: 5, title: "Final Polish", description: "Ultra-fine polish for mirror finish" },
  { step: 6, title: "Protection", description: "Apply sealant or ceramic coating" },
]

const pricingTiers = [
  { name: "Single Stage", basePrice: 400, features: ["Light swirls", "One-step polish"] },
  { name: "Two Stage", basePrice: 700, features: ["Moderate defects", "Compound & polish"] },
  { name: "Multi-Stage", basePrice: 1200, features: ["Heavy defects", "3+ stage correction"] },
]

const relatedServices = [
  {
    name: "Ceramic Coating",
    slug: "ceramic-coating",
    description: "Protect your perfected paint with ceramic coating",
    benefit: "Essential after paint correction - seals in the flawless finish for years",
  },
  {
    name: "Headlight Restoration",
    slug: "headlight-restoration",
    description: "Restore foggy headlights while correcting paint",
    benefit: "Complete exterior transformation - paint and headlights looking new",
  },
  {
    name: "Water Spot Removal",
    slug: "water-spot-removal",
    description: "Remove hard water stains and mineral deposits",
    benefit: "Often combined with paint correction for complete paint restoration",
  },
]

const faqs = [
  {
    question: "Do you service the Northwest Side area?",
    answer:
      "Yes! We provide valet paint correction service throughout Northwest Side including Medical Center, Bandera, Helotes, Leon Valley, and UTSA areas.",
  },
  {
    question: "Can you remove all scratches?",
    answer:
      "We can remove or significantly reduce most swirls and light-moderate scratches. Deep scratches through clear coat may need touch-up first.",
  },
  {
    question: "What's the deposit?",
    answer: "A 20% deposit secures your paint correction appointment and reserves your service date.",
  },
  {
    question: "Do I need ceramic coating after?",
    answer:
      "Highly recommended! Ceramic coating protects your newly corrected paint and maintains the flawless finish for 2-5 years.",
  },
]

export default function PaintCorrectionNorthwestSidePage() {
  return (
    <main className="min-h-screen">
      <ConversionTracking serviceName="Paint Correction" neighborhood="Northwest Side" />
      <StickyCTA phoneNumber="(726) 207-1007" ctaText="Free Quote" ctaLink="#hero-form" />

      <HeroWithForm
        serviceName="Paint Correction"
        serviceSlug="paint-correction"
        headline="Paint Correction Northwest Side San Antonio"
        subheadline="Remove swirls, scratches, and oxidation with professional multi-stage correction. Valet service to your Northwest Side location."
        benefits={[
          "Valet service throughout Northwest Side",
          "Multi-stage correction for perfection",
          "Remove swirls, scratches, oxidation",
          "IDA certified professionals",
          "10% profits to local children's charity",
        ]}
        imageUrl="/car-paint-correction-before-after-swirl-removal.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Northwest Side"
        landmarksServed={["Medical Center", "Bandera Road", "Helotes", "Leon Valley", "UTSA", "Huebner Road"]}
        averageResponseTime="2-3 hours"
        popularServices={["Paint Correction", "Ceramic Coating", "Scratch Removal"]}
      />

      <BeforeAfterGallery
        beforeImage="/car-paint-with-swirls-scratches-defects-before-cor.jpg"
        afterImage="/car-paint-correction-before-after-swirl-removal.jpg"
        title="Multi-Stage Paint Correction Results"
        description="Professional correction delivers mirror-like perfection"
      />

      <ServiceCalculator serviceName="Paint Correction" pricingTiers={pricingTiers} depositPercentage={20} />

      <ProcessTimeline steps={processSteps} />

      <RelatedServices currentService="Paint Correction" relatedServices={relatedServices} />

      <FAQSection faqs={faqs} />
    </main>
  )
}
