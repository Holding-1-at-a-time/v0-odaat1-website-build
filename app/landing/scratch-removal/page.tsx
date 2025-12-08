import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Scratch Removal San Antonio | Professional Paint Repair - One Detail At A Time",
  description:
    "Professional scratch removal in San Antonio. Repair light to moderate paint scratches. Touch-up and blending. Valet service available.",
  keywords: [
    "scratch removal san antonio",
    "paint scratch repair",
    "car scratch fix",
    "touch up paint",
    "paint chip repair",
  ],
}

const processSteps = [
  {
    step: 1,
    title: "Damage Assessment",
    description: "Evaluate scratch depth and determine best repair method - polishing, touch-up, or wet sanding.",
  },
  {
    step: 2,
    title: "Surface Preparation",
    description: "Clean and prepare area around scratch for optimal repair adhesion.",
  },
  {
    step: 3,
    title: "Scratch Repair",
    description: "Polish light scratches or apply professional touch-up paint for deeper damage.",
  },
  {
    step: 4,
    title: "Color Matching & Blending",
    description: "Expertly blend repairs to match surrounding paint perfectly.",
  },
]

const faqs = [
  {
    question: "Can all scratches be removed?",
    answer:
      "Surface scratches and light scratches can often be removed completely with polishing. Deeper scratches that penetrate the clear coat require touch-up paint but can be made nearly invisible with professional blending.",
  },
  {
    question: "What's the difference between scratch removal and repair?",
    answer:
      "Removal means polishing away surface-level scratches. Repair involves filling deeper scratches with touch-up paint. We'll assess and recommend the best approach.",
  },
  {
    question: "Will the repair be noticeable?",
    answer:
      "Professional repairs are expertly blended and polished to be virtually invisible. While we can't promise perfection, results are typically excellent.",
  },
  {
    question: "How long does scratch repair last?",
    answer:
      "When done properly, scratch repairs are permanent. We can also apply ceramic coating or sealant over repairs for added protection.",
  },
  {
    question: "Do you match paint colors exactly?",
    answer:
      "We use professional color-matching techniques and quality touch-up paints to achieve the closest possible match to your vehicle's paint.",
  },
  {
    question: "Can you do this at my location?",
    answer: "Yes! We bring all necessary equipment and materials to your home or office anywhere in San Antonio.",
  },
  {
    question: "What's required to schedule?",
    answer: "A 20% deposit secures your appointment. Balance is due upon completion.",
  },
  {
    question: "How does my service help the community?",
    answer:
      "10% of all profits go to Junior Achievement of South Texas, supporting business and financial education for local children.",
  },
]

export default function ScratchRemovalLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Scratch Removal"
        serviceSlug="scratch-removal"
        headline="Scratch Removal San Antonio"
        subheadline="Professional scratch repair that restores your paint. Light scratches removed, deep scratches expertly repaired."
        benefits={[
          "Remove or repair paint scratches professionally",
          "Expert color matching and blending",
          "Light scratches often completely removed",
          "Valet service - we come to you",
          "10% profits support Junior Achievement",
        ]}
        imageUrl="/car-paint-scratch-removal-before-and-after-profess.jpg"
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
