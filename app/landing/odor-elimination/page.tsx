import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Odor Elimination San Antonio | Remove Car Smells - One Detail At A Time",
  description:
    "Professional odor elimination in San Antonio. Remove smoke, pet, food odors. Complete sanitization. Valet service available.",
  keywords: [
    "odor elimination san antonio",
    "car smell removal",
    "smoke odor removal",
    "pet odor removal",
    "car sanitization",
  ],
}

const processSteps = [
  {
    step: 1,
    title: "Source Identification",
    description: "Locate the source of odors to ensure complete elimination, not just masking.",
  },
  {
    step: 2,
    title: "Deep Cleaning",
    description: "Steam clean all surfaces where odors can hide - seats, carpets, headliner, vents.",
  },
  {
    step: 3,
    title: "Odor Treatment",
    description: "Apply professional-grade odor elimination treatment that neutralizes odor molecules.",
  },
  {
    step: 4,
    title: "Ozone Treatment (If Needed)",
    description: "For stubborn odors, ozone treatment penetrates every surface for complete elimination.",
  },
]

const faqs = [
  {
    question: "Can you remove smoke odor completely?",
    answer:
      "Yes! Smoke odor is challenging but removable with our professional process including deep cleaning, odor neutralizers, and if needed, ozone treatment. We don't just mask it - we eliminate it.",
  },
  {
    question: "How do you remove pet odors?",
    answer:
      "We locate the source (often embedded in upholstery or carpets), deep clean with enzymatic cleaners, steam sanitize, and apply odor neutralizers. Pet odors are completely eliminated.",
  },
  {
    question: "What about mold and mildew smells?",
    answer:
      "We identify moisture sources, clean affected areas with antimicrobial treatments, and ensure proper drying to prevent recurrence. Mold odors require addressing the underlying moisture issue.",
  },
  {
    question: "Do you use chemicals with strong smells?",
    answer:
      "No. Professional odor elimination neutralizes odor molecules without heavy perfumes. Your car will smell fresh and clean, not chemically masked.",
  },
  {
    question: "How long do results last?",
    answer:
      "When the source is properly addressed and eliminated, results are permanent. We provide tips to prevent future odors from developing.",
  },
  {
    question: "Can you do this at my location?",
    answer:
      "Yes! Our mobile service brings all equipment needed for professional odor elimination to your home or office anywhere in San Antonio.",
  },
  {
    question: "What deposit is needed to book?",
    answer: "A 20% deposit secures your appointment time. The remaining balance is due when service is completed.",
  },
  {
    question: "How does this support charity?",
    answer:
      "10% of all profits go to Junior Achievement of South Texas, helping educate local children about business, finance, and entrepreneurship.",
  },
]

export default function OdorEliminationLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Odor Elimination"
        serviceSlug="odor-elimination"
        headline="Odor Elimination San Antonio"
        subheadline="Professional odor removal that actually works. Eliminate smoke, pet, food odors permanently - not just mask them."
        benefits={[
          "Complete odor elimination, not masking",
          "Remove smoke, pet, food, and mildew odors",
          "Deep sanitization included",
          "Valet service available",
          "10% profits support Junior Achievement",
        ]}
        imageUrl="/fresh-clean-car-interior-professional-odor-removal.jpg"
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
