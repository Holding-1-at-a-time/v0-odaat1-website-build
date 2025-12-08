import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Pet Hair Removal San Antonio | Complete Car Cleaning - One Detail At A Time",
  description:
    "Professional pet hair removal in San Antonio. Complete extraction from upholstery, carpets, and all surfaces. Valet service available.",
  keywords: [
    "pet hair removal san antonio",
    "dog hair car cleaning",
    "pet fur removal",
    "car hair extraction",
    "upholstery cleaning",
  ],
}

const processSteps = [
  {
    step: 1,
    title: "Pre-Treatment",
    description: "Loosen embedded pet hair with specialized tools and preparation.",
  },
  {
    step: 2,
    title: "Extraction",
    description: "Use professional pet hair removal tools to extract hair from all surfaces.",
  },
  {
    step: 3,
    title: "Deep Vacuuming",
    description: "High-powered vacuum with specialized attachments for complete hair removal.",
  },
  {
    step: 4,
    title: "Final Detail",
    description: "Hand detail remaining areas and inspect to ensure 100% hair removal.",
  },
]

const faqs = [
  {
    question: "Can you really remove ALL pet hair?",
    answer:
      "Yes! We use specialized tools, techniques, and professional equipment designed specifically for pet hair extraction. Your interior will be completely hair-free.",
  },
  {
    question: "How long does pet hair removal take?",
    answer:
      "Depending on the amount of hair and vehicle size, typically 2-3 hours. We take the time needed to ensure every hair is removed.",
  },
  {
    question: "Do you clean pet odors too?",
    answer:
      "Yes! Pet hair removal includes deep cleaning and sanitization that eliminates pet odors. We can also add specialized odor elimination treatments if needed.",
  },
  {
    question: "What about embedded hair in upholstery?",
    answer:
      "We use tools specifically designed to extract hair embedded deep in fabric and carpet fibers. Even the most stubborn embedded hair is removed.",
  },
  {
    question: "Can you prevent future pet hair buildup?",
    answer:
      "While we can't prevent pet hair completely, we can apply fabric protectants that make future hair easier to remove and help maintain your clean interior longer.",
  },
  {
    question: "Do you come to my location?",
    answer: "Yes! Our valet service brings all professional equipment to your home or office anywhere in San Antonio.",
  },
  {
    question: "What deposit is required?",
    answer: "A 20% deposit secures your appointment time. The remaining balance is due upon service completion.",
  },
  {
    question: "How does this support charity?",
    answer:
      "10% of all our profits go to Junior Achievement of South Texas, helping local children learn essential business and financial skills.",
  },
]

export default function PetHairRemovalLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Pet Hair Removal"
        serviceSlug="pet-hair-removal"
        headline="Pet Hair Removal San Antonio"
        subheadline="Complete pet hair extraction from every surface. Professional tools and techniques for a hair-free interior."
        benefits={[
          "100% pet hair extraction from all surfaces",
          "Specialized tools for embedded hair removal",
          "Odor elimination included",
          "Valet service available",
          "10% of profits support Junior Achievement",
        ]}
        imageUrl="/clean-car-interior-no-pet-hair-professional-detai.jpg"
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
