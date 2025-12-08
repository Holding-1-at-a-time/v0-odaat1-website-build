import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Hand Wash San Antonio | Premium Exterior Cleaning - One Detail At A Time",
  description:
    "Premium hand wash and sealant in San Antonio. Safe washing techniques, paint protection. Valet service available.",
  keywords: ["hand wash san antonio", "car wash", "exterior wash", "paint sealant", "mobile car wash"],
}

const processSteps = [
  {
    step: 1,
    title: "Pre-Rinse",
    description: "Thorough rinse to remove loose dirt and prevent scratching during wash.",
  },
  {
    step: 2,
    title: "pH-Neutral Wash",
    description: "Hand wash with premium pH-neutral soap that's safe for all surfaces.",
  },
  {
    step: 3,
    title: "Wheel & Tire Cleaning",
    description: "Dedicated wheel cleaning with specialized products and brushes.",
  },
  {
    step: 4,
    title: "Sealant Application",
    description: "Apply premium paint sealant for lasting protection and shine.",
  },
  {
    step: 5,
    title: "Final Details",
    description: "Dress tires, clean windows, and dry for spot-free finish.",
  },
]

const faqs = [
  {
    question: "Why hand wash instead of automatic car wash?",
    answer:
      "Hand washing is safer for your paint. Automatic car washes can create swirl marks and scratches. Our two-bucket method and premium products ensure scratch-free cleaning.",
  },
  {
    question: "What's included in hand wash service?",
    answer:
      "Complete exterior hand wash, wheel and tire cleaning, window cleaning, paint sealant application, and tire dressing. Everything to make your car shine.",
  },
  {
    question: "How is sealant different from wax?",
    answer:
      "Paint sealant lasts longer (3-6 months vs. 4-6 weeks for wax) and provides superior protection against UV, chemicals, and contaminants while enhancing shine.",
  },
  {
    question: "How often should I get a hand wash?",
    answer:
      "We recommend washing every 2-4 weeks to maintain appearance and protect paint. Regular washing prevents contaminant buildup that can damage paint.",
  },
  {
    question: "Do you come to my location?",
    answer:
      "Yes! Our valet service brings everything needed for premium hand washing to your home, office, or preferred location in San Antonio.",
  },
  {
    question: "What if it rains after washing?",
    answer:
      "Rain won't hurt your freshly washed vehicle. In fact, the sealant we apply causes water to bead and roll off, keeping your car cleaner longer.",
  },
  {
    question: "What deposit is needed?",
    answer: "A 20% deposit secures your appointment time. Balance is due upon service completion.",
  },
  {
    question: "How does this support the community?",
    answer:
      "10% of all profits go to Junior Achievement of South Texas, supporting education programs for local children.",
  },
]

export default function ExteriorHandWashLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Exterior Hand Wash & Sealant"
        serviceSlug="exterior-hand-wash"
        headline="Premium Hand Wash San Antonio"
        subheadline="Safe hand washing that protects your paint. Includes premium sealant for lasting shine and protection."
        benefits={[
          "Scratch-free two-bucket hand wash method",
          "Premium paint sealant included",
          "Wheel and tire cleaning",
          "Valet service - we come to you",
          "10% profits support Junior Achievement",
        ]}
        imageUrl="/luxury-car-ceramic-coating-shine-professional-deta.jpg"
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
