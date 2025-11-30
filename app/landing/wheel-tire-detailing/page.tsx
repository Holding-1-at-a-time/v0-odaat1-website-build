import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Wheel & Tire Detailing San Antonio | Professional Cleaning - One Detail At A Time",
  description:
    "Professional wheel and tire detailing in San Antonio. Deep cleaning, brake dust removal, tire dressing. Valet service available.",
  keywords: ["wheel detailing san antonio", "tire cleaning", "brake dust removal", "rim cleaning", "wheel polishing"],
}

const processSteps = [
  {
    step: 1,
    title: "Wheel Inspection",
    description: "Assess wheel condition, finish type, and contamination level.",
  },
  {
    step: 2,
    title: "Deep Cleaning",
    description: "Remove brake dust, tar, and road grime with specialized wheel cleaners and brushes.",
  },
  {
    step: 3,
    title: "Tire Cleaning & Scrubbing",
    description: "Clean tires thoroughly to remove browning and old dressing buildup.",
  },
  {
    step: 4,
    title: "Protection & Dressing",
    description: "Apply long-lasting tire dressing and wheel sealant for protection and shine.",
  },
]

const faqs = [
  {
    question: "Will you clean inside the wheel barrels?",
    answer:
      "Yes! We clean the entire wheel including hard-to-reach barrel areas where brake dust accumulates. This thorough approach ensures complete cleanliness.",
  },
  {
    question: "What causes wheels to look brown and dirty?",
    answer:
      "Brake dust is the primary culprit - it's corrosive metal particles from brake pads that bond to wheels. Road grime, tar, and environmental fallout also contribute.",
  },
  {
    question: "How often should wheels be detailed?",
    answer:
      "We recommend wheel detailing every 3-6 months, or more frequently if you drive in harsh conditions. Regular cleaning prevents permanent damage from brake dust.",
  },
  {
    question: "Can you clean all types of wheels?",
    answer:
      "Yes! We safely clean chrome, painted, powder-coated, polished aluminum, and custom wheels using appropriate products for each finish type.",
  },
  {
    question: "What makes your tire dressing different?",
    answer:
      "We use professional-grade dressings that won't sling onto paint, don't attract dirt, and provide a natural satin finish that lasts weeks.",
  },
  {
    question: "Do you offer mobile service?",
    answer:
      "Yes! We bring all equipment to your location throughout San Antonio for convenient on-site wheel and tire detailing.",
  },
  {
    question: "What's required to book?",
    answer:
      "A 20% deposit secures your appointment. Balance is due upon completion. We accept all major payment methods.",
  },
  {
    question: "How do you support the community?",
    answer:
      "10% of all profits go to Junior Achievement of South Texas, helping local children learn business and financial skills.",
  },
]

export default function WheelTireDetailingLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Wheel & Tire Detailing"
        serviceSlug="wheel-tire-detailing"
        headline="Wheel & Tire Detailing San Antonio"
        subheadline="Professional wheel and tire cleaning that removes brake dust and grime. Long-lasting protection and shine."
        benefits={[
          "Remove stubborn brake dust and road grime",
          "Clean wheel barrels and hard-to-reach areas",
          "Long-lasting tire dressing that doesn't sling",
          "Valet service - we come to you",
          "10% of profits support local children's education",
        ]}
        imageUrl="/clean-shiny-car-wheels-and-tires-professional-deta.jpg"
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
