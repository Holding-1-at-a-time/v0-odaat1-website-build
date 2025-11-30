import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Headlight Restoration San Antonio | Clear Bright Headlights - One Detail At A Time",
  description:
    "Professional headlight restoration in San Antonio. Remove oxidation, restore clarity, improve safety. Valet service available.",
  keywords: [
    "headlight restoration san antonio",
    "headlight cleaning",
    "foggy headlights",
    "headlight polish",
    "yellow headlights",
  ],
}

const processSteps = [
  {
    step: 1,
    title: "Assessment",
    description: "Inspect headlight condition and oxidation level to determine restoration approach.",
  },
  {
    step: 2,
    title: "Sanding",
    description: "Progressive wet sanding to remove oxidized layer and surface damage.",
  },
  {
    step: 3,
    title: "Polishing",
    description: "Machine polishing to restore crystal clarity and remove sanding marks.",
  },
  {
    step: 4,
    title: "UV Protection",
    description: "Apply professional-grade UV sealant to prevent future oxidation and yellowing.",
  },
]

const faqs = [
  {
    question: "Why do headlights get foggy and yellow?",
    answer:
      "UV exposure from the sun causes the plastic lens to oxidize over time, creating a cloudy yellow appearance. This is accelerated by road debris and environmental factors.",
  },
  {
    question: "Will restoration make my headlights look new?",
    answer:
      "Yes! Professional restoration removes the oxidized layer and restores factory clarity. Your headlights will look like new and significantly improve nighttime visibility.",
  },
  {
    question: "How long does headlight restoration last?",
    answer:
      "With our professional UV protection coating, results typically last 2-3 years. Proper maintenance and parking in shade can extend this even longer.",
  },
  {
    question: "Is this safer than replacing headlights?",
    answer:
      "Restoration is much more affordable than replacement and equally effective for improving visibility. It's the smart choice for restoring safety without expensive new parts.",
  },
  {
    question: "Do you offer mobile service?",
    answer:
      "Yes! We bring all equipment to your location throughout San Antonio. Headlight restoration can be completed on-site in about 1-2 hours.",
  },
  {
    question: "What's required to book?",
    answer:
      "A 20% deposit secures your appointment. The remaining balance is due upon completion. We accept all major payment methods.",
  },
  {
    question: "How does this help local children?",
    answer:
      "10% of all profits go to Junior Achievement of South Texas, supporting financial literacy and entrepreneurship education for local students.",
  },
]

export default function HeadlightRestorationLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Headlight Restoration"
        serviceSlug="headlight-restoration"
        headline="Headlight Restoration San Antonio"
        subheadline="Restore crystal-clear headlights for improved safety and appearance. Professional restoration that lasts."
        benefits={[
          "Restore factory clarity and brightness",
          "Improve nighttime driving safety",
          "UV protection prevents future yellowing",
          "Valet service - we come to you",
          "10% of profits support Junior Achievement",
        ]}
        imageUrl="/headlight-restoration-before-after-clear-bright.jpg"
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
