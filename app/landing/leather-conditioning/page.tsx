import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Leather Conditioning San Antonio | Professional Care - One Detail At A Time",
  description:
    "Professional leather conditioning in San Antonio. Restore softness, prevent cracking, protect investment. Valet service available.",
  keywords: [
    "leather conditioning san antonio",
    "leather seat care",
    "leather restoration",
    "leather cleaning",
    "leather protection",
  ],
}

const processSteps = [
  {
    step: 1,
    title: "Assessment",
    description: "Evaluate leather condition, identify problem areas, and determine treatment approach.",
  },
  {
    step: 2,
    title: "Deep Cleaning",
    description: "pH-balanced leather cleaner to remove dirt, oils, and contaminants without damage.",
  },
  {
    step: 3,
    title: "Conditioning",
    description: "Premium leather conditioner to restore natural oils, softness, and flexibility.",
  },
  {
    step: 4,
    title: "Protection",
    description: "UV protectant application to prevent fading and cracking from sun exposure.",
  },
]

const faqs = [
  {
    question: "Why does leather need conditioning?",
    answer:
      "Leather naturally loses moisture over time, especially from sun exposure and heat. Conditioning restores oils, prevents cracking, and keeps leather soft and supple.",
  },
  {
    question: "How often should leather be conditioned?",
    answer:
      "We recommend professional leather conditioning every 3-6 months, or more frequently for vehicles exposed to extreme heat or sun in Texas.",
  },
  {
    question: "Can you fix cracks in leather?",
    answer:
      "While conditioning prevents cracks, existing cracks may require repair services. We can assess and recommend solutions during consultation.",
  },
  {
    question: "Is your conditioner safe for all leather types?",
    answer:
      "Yes! We use professional products safe for all automotive leather including natural, semi-aniline, and protected leather finishes.",
  },
  {
    question: "Will conditioning make leather greasy?",
    answer:
      "No. Professional conditioners penetrate and nourish without leaving greasy residue. Your leather will feel natural and soft, not slippery.",
  },
  {
    question: "Do you offer mobile service?",
    answer:
      "Yes! We bring everything needed for professional leather conditioning to your location anywhere in San Antonio.",
  },
  {
    question: "What's the booking deposit?",
    answer: "A 20% deposit is required to secure your appointment. Balance is due upon service completion.",
  },
  {
    question: "How do you give back?",
    answer:
      "10% of all profits go to Junior Achievement of South Texas, supporting financial literacy and entrepreneurship education for local children.",
  },
]

export default function LeatherConditioningLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Leather Conditioning"
        serviceSlug="leather-conditioning"
        headline="Leather Conditioning San Antonio"
        subheadline="Professional leather care that restores softness and prevents cracking. Protect your leather investment."
        benefits={[
          "Restore natural softness and suppleness",
          "Prevent cracking and premature aging",
          "UV protection against sun damage",
          "Valet service - we come to you",
          "10% profits support Junior Achievement",
        ]}
        imageUrl="/luxury-car-leather-seats-conditioning-professional.jpg"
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
