import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import { BeforeAfterGallery } from "@/components/landing/before-after-gallery"
import { TrustBadges } from "@/components/landing/trust-badges"
import { ServiceCalculator } from "@/components/landing/service-calculator"
import { StickyCTA } from "@/components/landing/sticky-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Paint Correction San Antonio | Remove Swirls & Scratches - One Detail At A Time",
  description:
    "Professional paint correction in San Antonio. Remove swirls, scratches, oxidation. IDA certified. Valet service. 10% profits to Junior Achievement.",
  keywords: [
    "paint correction san antonio",
    "swirl removal",
    "scratch removal",
    "paint polishing",
    "car paint restoration",
  ],
  openGraph: {
    title: "Paint Correction San Antonio | One Detail At A Time",
    description: "Remove swirls and scratches with professional paint correction. Book now!",
    type: "website",
  },
}

const processSteps = [
  {
    step: 1,
    title: "Paint Inspection",
    description: "Thorough assessment of paint defects using specialized lighting to identify all imperfections.",
  },
  {
    step: 2,
    title: "Wash & Decontamination",
    description: "Complete wash, clay bar, and iron remover treatment to prepare surface for correction.",
  },
  {
    step: 3,
    title: "Paint Thickness Measurement",
    description: "Measure paint depth across all panels to ensure safe correction without risking clear coat.",
  },
  {
    step: 4,
    title: "Multi-Stage Correction",
    description: "Progressive polishing stages to remove defects while preserving maximum clear coat thickness.",
  },
  {
    step: 5,
    title: "Final Polish",
    description: "Ultra-fine polish to eliminate any remaining haze and achieve flawless mirror finish.",
  },
  {
    step: 6,
    title: "Protection Application",
    description: "Apply premium sealant or ceramic coating to protect the perfected paint surface.",
  },
]

const faqs = [
  {
    question: "What is paint correction?",
    answer:
      "Paint correction is the process of removing surface imperfections like swirl marks, scratches, oxidation, and holograms using specialized machine polishers and compounds. It restores your paint to a flawless, mirror-like finish.",
  },
  {
    question: "How is paint correction different from regular polishing?",
    answer:
      "Paint correction is a precise, multi-stage process that permanently removes defects by leveling the clear coat. Regular polishing often just fills in or masks imperfections temporarily. Our correction provides lasting results.",
  },
  {
    question: "Will paint correction remove all scratches?",
    answer:
      "Paint correction can remove or significantly reduce swirl marks, light to moderate scratches, and oxidation. Deep scratches that penetrate through the clear coat may require touch-up paint before correction.",
  },
  {
    question: "How long does paint correction last?",
    answer:
      "Paint correction results are permanent as long as the paint is properly maintained. We recommend protecting the corrected paint with ceramic coating or regular sealant applications and proper wash techniques.",
  },
  {
    question: "Is paint correction safe for my car?",
    answer:
      "Yes, when performed by certified professionals like our IDA-certified team. We measure paint thickness before correction to ensure we stay within safe limits and preserve your clear coat.",
  },
  {
    question: "Do you offer mobile paint correction?",
    answer:
      "Yes! We bring our professional equipment to your location throughout San Antonio. Our valet service means you get expert paint correction without the inconvenience of visiting a shop.",
  },
  {
    question: "What's the deposit requirement?",
    answer:
      "A 20% deposit is required to book your paint correction appointment. This secures your time slot and allows us to schedule properly. Balance is due upon completion.",
  },
  {
    question: "Should I get ceramic coating after paint correction?",
    answer:
      "Highly recommended! Paint correction creates the perfect surface for ceramic coating application. The coating will protect your newly perfected paint and maintain that flawless finish for years.",
  },
]

const pricingTiers = [
  { name: "Single Stage", basePrice: 400, features: ["Remove light swirls", "One-step polish", "Sealant application"] },
  { name: "Two Stage", basePrice: 700, features: ["Remove moderate defects", "Compound & polish", "Premium sealant"] },
  {
    name: "Multi-Stage",
    basePrice: 1200,
    features: ["Remove heavy defects", "3+ stage correction", "Ceramic coating ready"],
  },
]

export default function PaintCorrectionLandingPage() {
  return (
    <main className="min-h-screen">
      <StickyCTA phoneNumber="(726) 207-1007" ctaText="Get Free Quote" ctaLink="#hero-form" />

      <HeroWithForm
        serviceName="Paint Correction"
        serviceSlug="paint-correction"
        headline="Paint Correction San Antonio - Flawless Finish"
        subheadline="Remove swirls, scratches, and oxidation with multi-stage paint correction. Restore your vehicle's paint to showroom perfection."
        benefits={[
          "Remove swirl marks, scratches, and paint imperfections",
          "Multi-stage correction for mirror-like finish",
          "IDA certified with professional-grade equipment",
          "Valet service available throughout San Antonio",
          "10% profits support Junior Achievement South Texas",
        ]}
        imageUrl="/car-paint-correction-before-after-swirl-removal.jpg"
      />

      <TrustBadges />

      <BenefitsGrid />

      <BeforeAfterGallery
        beforeImage="/car-paint-with-swirls-scratches-defects-before-cor.jpg"
        afterImage="/car-paint-correction-before-after-swirl-removal.jpg"
        title="Remove Swirls & Scratches"
        description="Our multi-stage correction process delivers mirror-like perfection"
      />

      <ServiceCalculator serviceName="Paint Correction" pricingTiers={pricingTiers} depositPercentage={20} />

      <ProcessTimeline steps={processSteps} />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection faqs={faqs} />

      <DepositCTA />
    </main>
  )
}
