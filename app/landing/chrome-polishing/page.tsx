import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Chrome Polishing San Antonio | Restore Shine - One Detail At A Time",
  description:
    "Professional chrome polishing in San Antonio. Restore mirror shine to chrome trim, wheels, and accessories. Valet service available.",
  keywords: ["chrome polishing san antonio", "chrome restoration", "metal polishing", "chrome trim", "chrome wheels"],
}

const processSteps = [
  {
    step: 1,
    title: "Assessment",
    description: "Evaluate chrome condition and identify oxidation, pitting, or damage.",
  },
  {
    step: 2,
    title: "Cleaning",
    description: "Remove dirt, grime, and surface contaminants from all chrome surfaces.",
  },
  {
    step: 3,
    title: "Polishing",
    description: "Progressive polishing to remove oxidation and restore mirror shine.",
  },
  {
    step: 4,
    title: "Protection",
    description: "Apply sealant to protect chrome and maintain shine longer.",
  },
]

const faqs = [
  {
    question: "Can you restore old tarnished chrome?",
    answer:
      "Yes! Most oxidation and tarnish can be removed with professional polishing. Severely pitted chrome may have limitations, but results are typically excellent.",
  },
  {
    question: "What chrome parts can you polish?",
    answer:
      "We polish chrome wheels, trim, bumpers, door handles, exhaust tips, grilles, and any other chrome or metal accessories on your vehicle.",
  },
  {
    question: "How do you protect chrome after polishing?",
    answer:
      "We apply protective sealants designed for chrome that resist oxidation and make future cleaning easier while maintaining shine.",
  },
  {
    question: "Will polishing remove rust?",
    answer:
      "Surface rust can often be removed with polishing. Rust that has penetrated deeply into chrome may be permanent and require replacement.",
  },
  {
    question: "How long does polished chrome stay shiny?",
    answer:
      "With proper protection and maintenance, polished chrome can stay shiny for months. Regular washing and avoiding harsh chemicals helps maintain results.",
  },
  {
    question: "Do you offer mobile service?",
    answer: "Yes! We bring all polishing equipment to your location anywhere in San Antonio.",
  },
  {
    question: "What deposit is required?",
    answer: "A 20% deposit secures your appointment time. Remaining balance is due upon service completion.",
  },
  {
    question: "How does this support charity?",
    answer:
      "10% of all profits go to Junior Achievement of South Texas, helping educate local children about business and financial literacy.",
  },
]

export default function ChromePolishingLandingPage() {
  return (
    <main className="min-h-screen">
      <HeroWithForm
        serviceName="Chrome Polishing"
        serviceSlug="chrome-polishing"
        headline="Chrome Polishing San Antonio"
        subheadline="Restore mirror shine to chrome trim, wheels, and accessories. Professional polishing that removes oxidation and tarnish."
        benefits={[
          "Restore mirror shine to chrome surfaces",
          "Remove oxidation and tarnish",
          "Polish wheels, trim, and accessories",
          "Valet service available",
          "10% profits support Junior Achievement",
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
