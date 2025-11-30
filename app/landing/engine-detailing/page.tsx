import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Engine Detailing San Antonio | Professional Engine Bay Cleaning - One Detail At A Time",
  description:
    "Professional engine bay detailing in San Antonio. Safe degreasing, steam cleaning. Valet service available. 10% profits to charity.",
  keywords: [
    "engine detailing san antonio",
    "engine bay cleaning",
    "engine degreasing",
    "engine steam clean",
    "motor cleaning",
  ],
}

const processSteps = [
  {
    step: 1,
    title: "Protection Prep",
    description: "Cover sensitive electrical components and air intakes to ensure safe cleaning.",
  },
  {
    step: 2,
    title: "Degreasing",
    description: "Apply professional degreaser to break down oil, grease, and grime buildup.",
  },
  {
    step: 3,
    title: "Steam Cleaning",
    description: "High-pressure steam cleaning to safely remove all contaminants without harsh chemicals.",
  },
  {
    step: 4,
    title: "Drying & Dressing",
    description: "Thoroughly dry engine bay and apply protective dressing to hoses, plastics, and rubber components.",
  },
]

const faqs = [
  {
    question: "Is engine detailing safe for my vehicle?",
    answer:
      "We protect all sensitive electrical components before cleaning and use proper techniques approved for modern vehicles. Engine detailing is completely safe when done by professionals.",
  },
  {
    question: "Why should I detail my engine bay?",
    answer:
      "A clean engine bay makes maintenance easier, helps identify leaks early, improves resale value, and prevents corrosion from built-up grime and salt.",
  },
  {
    question: "How often should I get engine detailing?",
    answer:
      "We recommend engine detailing once or twice per year, or before major services/inspections to make it easier for mechanics to work on your vehicle.",
  },
  {
    question: "Will water damage electrical components?",
    answer:
      "No. We use professional steam cleaning techniques and protect sensitive components. Modern engine bays are designed to handle water exposure.",
  },
  {
    question: "Can you do this at my location?",
    answer:
      "Yes! Our mobile service brings everything needed for professional engine detailing to your home or office anywhere in San Antonio.",
  },
  {
    question: "What deposit is required?",
    answer: "A 20% deposit secures your appointment time. The balance is due upon service completion.",
  },
  {
    question: "How does my service support the community?",
    answer:
      "10% of all profits go directly to Junior Achievement of South Texas, helping educate local children about business, finance, and entrepreneurship.",
  },
]

export default function EngineDetailingLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Engine Detailing"
        serviceSlug="engine-detailing"
        headline="Engine Bay Detailing San Antonio"
        subheadline="Professional engine bay cleaning that's safe and effective. Remove grease, grime, and restore your engine compartment."
        benefits={[
          "Safe degreasing and steam cleaning",
          "Improves appearance and resale value",
          "Helps identify leaks and issues early",
          "Valet service available",
          "10% profits support Junior Achievement",
        ]}
        imageUrl="/clean-engine-bay-detailed-professional.jpg"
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
