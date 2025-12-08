import type { Metadata } from "next"
import { HeroWithForm } from "@/components/landing/hero-with-form"
import { TrustBadges } from "@/components/landing/trust-badges"
import { BeforeAfterGallery } from "@/components/landing/before-after-gallery"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ServiceCalculator } from "@/components/landing/service-calculator"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { LocationSpecificContent } from "@/components/landing/location-specific-content"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import { StickyCTA } from "@/components/landing/sticky-cta"
import { JsonLdSchema } from "@/components/json-ld-schema"

export const metadata: Metadata = {
  title: "Paint Correction Stone Oak | Remove Swirls & Scratches San Antonio",
  description:
    "Professional paint correction in Stone Oak, San Antonio. Remove swirls, scratches, oxidation. IDA certified, free valet service. Restore your paint today!",
  alternates: {
    canonical: "https://odaat1.com/landing/paint-correction-stone-oak",
  },
}

export default function PaintCorrectionStoneOakPage() {
  const beforeAfterImages = [
    {
      before: "/car-paint-correction-before-after-swirl-removal.jpg",
      after: "/car-paint-correction-before-after-swirl-removal.jpg",
      title: "Multi-Stage Paint Correction",
      location: "Stone Oak",
    },
  ]

  const steps = [
    {
      title: "Free Valet Pickup",
      description: "Convenient pickup from your Stone Oak location",
      duration: "15 mins",
    },
    {
      title: "Paint Assessment",
      description: "Detailed inspection with paint depth gauge",
      duration: "30 mins",
    },
    {
      title: "Wash & Decontamination",
      description: "Remove all surface contaminants",
      duration: "1-2 hours",
    },
    {
      title: "Multi-Stage Correction",
      description: "Remove swirls, scratches, and oxidation",
      duration: "6-8 hours",
    },
    {
      title: "Polish & Protection",
      description: "Final polish and sealant application",
      duration: "2-3 hours",
    },
    {
      title: "Free Valet Return",
      description: "Vehicle delivered back to Stone Oak",
      duration: "15 mins",
    },
  ]

  return (
    <>
      <JsonLdSchema type="service" />
      <StickyCTA />

      <HeroWithForm
        title="Professional Paint Correction in Stone Oak"
        subtitle="Remove swirls, scratches, and oxidation with multi-stage paint correction. IDA certified expertise, free valet service to your Stone Oak location."
        serviceName="Paint Correction"
        serviceSlug="paint-correction"
        backgroundImage="/car-paint-correction-before-after-swirl-removal.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Stone Oak"
        distance="15 minutes"
        landmarks={["Stone Oak Parkway", "The Rim", "Sonterra", "TPC San Antonio", "Wilderness Oak", "Canyon Springs"]}
        serviceName="Paint Correction"
      />

      <BeforeAfterGallery images={beforeAfterImages} serviceName="Paint Correction" />

      <BenefitsGrid />

      <ServiceCalculator serviceName="Paint Correction" basePrice={500} />

      <ProcessTimeline
        title="Our Stone Oak Paint Correction Process"
        subtitle="Restore your vehicle's showroom shine"
        steps={steps}
      />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection serviceName="Paint Correction" />

      <DepositCTA serviceName="Paint Correction" />
    </>
  )
}
