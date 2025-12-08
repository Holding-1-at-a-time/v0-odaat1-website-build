import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { LocationSpecificContent } from "@/components/landing/location-specific-content"
import { BeforeAfterGallery } from "@/components/landing/before-after-gallery"
import { CharityMission } from "@/components/landing/charity-mission"
import { FAQSection } from "@/components/landing/faq-section"
import { TrustBadges } from "@/components/landing/trust-badges"
import { StickyCTA } from "@/components/landing/sticky-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Paint Correction Alamo Heights | Remove Swirls - One Detail At A Time",
  description:
    "Professional paint correction in Alamo Heights. Remove swirls, scratches, oxidation. Valet service to your home. IDA certified. Call (726) 207-1007",
  keywords: [
    "paint correction alamo heights",
    "swirl removal alamo heights",
    "luxury car detailing",
    "paint polishing 78209",
  ],
}

const faqs = [
  {
    question: "Do you service Alamo Heights residences?",
    answer:
      "Yes! We provide convenient valet service throughout Alamo Heights, Terrell Hills, and surrounding luxury neighborhoods. We come to your home.",
  },
  {
    question: "What paint defects can you remove?",
    answer:
      "We remove swirl marks, light to moderate scratches, oxidation, water spots, and holograms. Our multi-stage correction delivers flawless, mirror-like results.",
  },
  {
    question: "How much is the deposit?",
    answer:
      "A 20% deposit secures your paint correction appointment. This reserves your date and allows proper scheduling.",
  },
  {
    question: "Should I get ceramic coating after?",
    answer:
      "Highly recommended! Paint correction creates the perfect surface for ceramic coating. The coating protects your newly perfected paint for years.",
  },
]

export default function PaintCorrectionAlamoHeightsPage() {
  return (
    <main className="min-h-screen">
      <StickyCTA phoneNumber="(726) 207-1007" ctaText="Free Quote" ctaLink="#hero-form" />

      <HeroWithForm
        serviceName="Paint Correction"
        serviceSlug="paint-correction"
        headline="Paint Correction Alamo Heights"
        subheadline="Remove swirls and scratches with professional multi-stage correction. Valet service to your Alamo Heights home."
        benefits={[
          "Valet service throughout Alamo Heights",
          "Multi-stage correction for perfection",
          "IDA certified professionals",
          "Luxury vehicle specialists",
          "10% profits support local education",
        ]}
        imageUrl="/car-paint-correction-before-after-swirl-removal.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Alamo Heights"
        landmarksServed={["Alamo Heights High School", "Terrell Hills", "Olmos Park", "Lincoln Heights"]}
        averageResponseTime="Same day"
        popularServices={["Paint Correction", "Ceramic Coating", "Scratch Removal"]}
      />

      <BeforeAfterGallery
        beforeImage="/luxury-car-paint-with-swirls-before-correction.jpg"
        afterImage="/car-paint-correction-before-after-swirl-removal.jpg"
        title="Flawless Paint Restoration"
        description="Multi-stage correction removes all defects for mirror-like perfection"
      />

      <BenefitsGrid />

      <CharityMission />

      <FAQSection faqs={faqs} />
    </main>
  )
}
