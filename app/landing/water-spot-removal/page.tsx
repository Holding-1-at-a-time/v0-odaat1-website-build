import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Water Spot Removal San Antonio | Hard Water Stain Removal - One Detail At A Time",
  description:
    "Professional water spot removal in San Antonio. Remove hard water stains, mineral deposits, etching. Valet service available.",
  keywords: [
    "water spot removal san antonio",
    "hard water stain removal",
    "mineral deposit removal",
    "water spot etching",
    "paint etching removal",
  ],
}

const processSteps = [
  {
    step: 1,
    title: "Spot Assessment",
    description: "Evaluate water spot severity - surface staining vs. etched clear coat damage.",
  },
  {
    step: 2,
    title: "Chemical Treatment",
    description: "Apply specialized water spot remover to dissolve mineral deposits safely.",
  },
  {
    step: 3,
    title: "Polishing (If Needed)",
    description: "For etched spots, carefully polish to remove damaged clear coat layer.",
  },
  {
    step: 4,
    title: "Protection",
    description: "Apply sealant or ceramic coating to prevent future water spotting.",
  },
]

const faqs = [
  {
    question: "What causes water spots on cars?",
    answer:
      "Water spots form when hard water (containing minerals like calcium and magnesium) evaporates, leaving mineral deposits. San Antonio's hard water makes this especially common. UV exposure can etch these deposits into the clear coat.",
  },
  {
    question: "Can all water spots be removed?",
    answer:
      "Most water spots can be removed completely. Surface spots come off easily. Etched spots (where minerals have damaged the clear coat) require polishing but can typically be removed or significantly improved.",
  },
  {
    question: "Will water spots damage my paint?",
    answer:
      "If left untreated, water spots can permanently etch into clear coat, especially in Texas sun. The longer they sit, the more difficult removal becomes. Early treatment is best.",
  },
  {
    question: "How can I prevent water spots?",
    answer:
      "Dry your vehicle after washing (especially in San Antonio's hard water), use spot-free rinse systems, and apply protective sealants or ceramic coating that bead water more effectively.",
  },
  {
    question: "Is this different from regular washing?",
    answer:
      "Yes. Regular washing won't remove mineral deposits or etching. We use specialized chemicals and techniques specifically designed for water spot removal.",
  },
  {
    question: "Do you offer valet service?",
    answer: "Yes! We bring all equipment to your location anywhere in San Antonio for convenient water spot removal.",
  },
  {
    question: "What deposit is required?",
    answer: "A 20% deposit secures your appointment time. Remaining balance is due upon service completion.",
  },
  {
    question: "How does this help local children?",
    answer:
      "10% of all profits go to Junior Achievement of South Texas, supporting financial literacy and entrepreneurship education.",
  },
]

export default function WaterSpotRemovalLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Water Spot Removal"
        serviceSlug="water-spot-removal"
        headline="Water Spot Removal San Antonio"
        subheadline="Remove hard water stains and mineral deposits. Professional treatment for surface spots and etched damage."
        benefits={[
          "Remove hard water stains and mineral deposits",
          "Specialized treatment for San Antonio's hard water",
          "Polish etched clear coat damage",
          "Valet service available",
          "10% profits support Junior Achievement",
        ]}
        imageUrl="/car-paint-no-water-spots-perfect-shine-professio.jpg"
      />

      <BenefitsGrid />

      <ProcessTimeline steps={processSteps} />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection faqs={faqs} />

      <DepositCTA />
    </main>
  )
}
