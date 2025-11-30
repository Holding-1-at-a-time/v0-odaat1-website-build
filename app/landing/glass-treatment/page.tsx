import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Glass Treatment San Antonio | Rain Repellent Coating - One Detail At A Time",
  description:
    "Professional glass treatment in San Antonio. Hydrophobic rain-repellent coating. Improved visibility and safety. Valet service available.",
  keywords: [
    "glass treatment san antonio",
    "rain repellent",
    "windshield coating",
    "hydrophobic glass",
    "rain-x alternative",
  ],
}

const processSteps = [
  {
    step: 1,
    title: "Glass Cleaning",
    description: "Thoroughly clean all glass to remove oils, dirt, and contaminants.",
  },
  {
    step: 2,
    title: "Surface Preparation",
    description: "Polish glass to remove embedded contaminants and create ideal bonding surface.",
  },
  {
    step: 3,
    title: "Coating Application",
    description: "Apply professional hydrophobic glass coating that repels water and improves visibility.",
  },
  {
    step: 4,
    title: "Curing",
    description: "Allow proper curing time for maximum durability and performance.",
  },
]

const faqs = [
  {
    question: "What is hydrophobic glass treatment?",
    answer:
      "Hydrophobic glass coating creates a water-repellent surface that causes water to bead up and slide off. This dramatically improves visibility in rain and reduces need for wipers.",
  },
  {
    question: "How long does glass treatment last?",
    answer:
      "Professional glass treatments typically last 6-12 months depending on driving conditions and wiper usage. Much longer lasting than spray-on products.",
  },
  {
    question: "Does it work on all windows?",
    answer: "Yes! We can treat windshield, side windows, rear window, and even mirrors for complete rain protection.",
  },
  {
    question: "Will it affect wiper performance?",
    answer:
      "No, windshield wipers work normally on treated glass. In fact, you'll use them less because water sheets off more effectively.",
  },
  {
    question: "Is this better than Rain-X?",
    answer:
      "Professional glass coatings last significantly longer than consumer spray products and provide superior water repellency. They also don't create the streaking some sprays cause.",
  },
  {
    question: "Does it help with bugs and road grime?",
    answer:
      "Yes! The hydrophobic coating also makes it harder for bugs, dirt, and road grime to stick. They wash off more easily.",
  },
  {
    question: "Can you do this at my location?",
    answer:
      "Yes! We bring everything needed for professional glass treatment to your home or office anywhere in San Antonio.",
  },
  {
    question: "What's the booking deposit?",
    answer: "A 20% deposit is required to secure your appointment. Balance is due upon service completion.",
  },
]

export default function GlassTreatmentLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Glass Treatment"
        serviceSlug="glass-treatment"
        headline="Glass Treatment San Antonio"
        subheadline="Hydrophobic rain-repellent coating for superior visibility. Professional treatment that lasts months, not weeks."
        benefits={[
          "Water beads and slides off windshield",
          "Improved visibility in rain",
          "Lasts 6-12 months",
          "Valet service - we come to you",
          "10% profits support Junior Achievement",
        ]}
        imageUrl="/car-windshield-rain-repellent-water-beading-clea.jpg"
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
