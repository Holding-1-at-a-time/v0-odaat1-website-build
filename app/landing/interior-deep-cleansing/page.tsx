import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Interior Deep Cleaning San Antonio | Professional Detailing - One Detail At A Time",
  description:
    "Professional interior deep cleaning in San Antonio. Remove stains, odors, pet hair. Steam cleaning, upholstery care. Valet service available.",
  keywords: [
    "interior detailing san antonio",
    "car interior cleaning",
    "upholstery cleaning",
    "stain removal",
    "odor removal",
  ],
}

const processSteps = [
  {
    step: 1,
    title: "Complete Vacuum",
    description: "Thorough vacuuming of all surfaces including seats, carpets, floor mats, and hard-to-reach areas.",
  },
  {
    step: 2,
    title: "Steam Cleaning",
    description: "High-temperature steam cleaning to sanitize and deep clean all interior surfaces.",
  },
  {
    step: 3,
    title: "Stain Treatment",
    description: "Professional stain removal on upholstery, carpets, and fabric surfaces.",
  },
  {
    step: 4,
    title: "Leather Conditioning",
    description: "Clean and condition leather surfaces to restore softness and prevent cracking.",
  },
  {
    step: 5,
    title: "Dashboard & Console Detailing",
    description: "Clean and dress all dashboard, console, and door panel surfaces.",
  },
  {
    step: 6,
    title: "Final Touches",
    description: "Windows, mirrors, and air vents cleaned for a complete fresh interior.",
  },
]

const faqs = [
  {
    question: "How do you remove tough stains?",
    answer:
      "We use professional-grade extractors and specialized cleaning solutions designed for automotive interiors. Most stains including coffee, food, ink, and more can be significantly reduced or completely removed.",
  },
  {
    question: "Can you remove pet hair completely?",
    answer:
      "Yes! We use specialized pet hair removal tools and techniques that extract embedded hair from upholstery and carpets. Your interior will be completely hair-free.",
  },
  {
    question: "Do you clean leather seats?",
    answer:
      "Absolutely. We use pH-balanced leather cleaners followed by premium conditioning treatments that clean, protect, and restore your leather's natural softness and appearance.",
  },
  {
    question: "How do you eliminate odors?",
    answer:
      "We deep clean all surfaces where odors originate, use steam sanitization, and can apply specialized odor elimination treatments. We address the source, not just mask the smell.",
  },
  {
    question: "Is steam cleaning safe for my interior?",
    answer:
      "Yes! Professional steam cleaning is safe and highly effective for automotive interiors. It sanitizes without harsh chemicals and is safe for all materials including fabric, leather, vinyl, and plastic.",
  },
  {
    question: "Do you offer valet service?",
    answer:
      "Yes! We come to your home or office anywhere in San Antonio. Our mobile unit is fully equipped for professional interior detailing on-site.",
  },
  {
    question: "What's the booking deposit?",
    answer:
      "We require a 20% deposit to reserve your appointment time. The remaining balance is due when service is completed.",
  },
  {
    question: "How does my payment support charity?",
    answer:
      "10% of all our profits go to Junior Achievement of South Texas, helping local children learn business and financial skills. Your service makes a real difference in our community.",
  },
]

export default function InteriorDeepCleansingLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Interior Deep Cleansing"
        serviceSlug="interior-deep-cleansing"
        headline="Interior Deep Cleaning San Antonio"
        subheadline="Professional deep cleaning that makes your interior look and smell brand new. Remove stains, odors, and restore your vehicle's interior."
        benefits={[
          "Remove tough stains from upholstery and carpets",
          "Eliminate odors with deep steam sanitization",
          "Complete pet hair extraction",
          "Valet service - we come to you",
          "Supporting Junior Achievement with 10% of profits",
        ]}
        imageUrl="/professional-car-interior-cleaning-steam-detailing.jpg"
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
