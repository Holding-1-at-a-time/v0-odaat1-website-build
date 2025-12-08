import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import { BeforeAfterGallery } from "@/components/landing/before-after-gallery"
import { TrustBadges } from "@/components/landing/trust-badges"
import { ServiceCalculator } from "@/components/landing/service-calculator"
import { StickyCTA } from "@/components/landing/sticky-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Auto Detailing San Antonio | Professional Service - One Detail At A Time",
  description:
    "Complete auto detailing in San Antonio. Interior & exterior detailing, IDA certified, valet service. 10% of profits support Junior Achievement of South Texas.",
  keywords: [
    "auto detailing san antonio",
    "car detailing",
    "professional detailing",
    "stone oak detailing",
    "mobile detailing",
  ],
  openGraph: {
    title: "Auto Detailing San Antonio | One Detail At A Time",
    description: "Complete auto detailing with valet service. Book today!",
    type: "website",
  },
}

const processSteps = [
  {
    step: 1,
    title: "Vehicle Assessment",
    description: "We inspect your vehicle's condition and discuss your specific needs and expectations.",
  },
  {
    step: 2,
    title: "Exterior Wash & Decontamination",
    description: "Thorough hand wash, clay bar treatment, and iron remover to eliminate all surface contaminants.",
  },
  {
    step: 3,
    title: "Interior Deep Cleaning",
    description:
      "Vacuum, steam clean, and detail all interior surfaces including upholstery, dashboard, and door panels.",
  },
  {
    step: 4,
    title: "Paint Enhancement",
    description: "Polish paint to remove minor imperfections and enhance gloss for a showroom finish.",
  },
  {
    step: 5,
    title: "Protection Application",
    description: "Apply premium wax or sealant to protect paint and enhance shine.",
  },
  {
    step: 6,
    title: "Final Details",
    description: "Dress tires, clean windows, and perform final inspection to ensure perfection.",
  },
]

const faqs = [
  {
    question: "What's included in a full auto detailing service?",
    answer:
      "Our complete auto detailing includes exterior hand wash, clay bar treatment, paint polish, wax/sealant application, interior vacuuming, steam cleaning, leather conditioning, window cleaning, tire dressing, and engine bay cleaning. Every surface is meticulously cleaned and protected.",
  },
  {
    question: "How long does auto detailing take?",
    answer:
      "A full detail typically takes 4-6 hours depending on your vehicle's size and condition. We never rush the process to ensure exceptional results.",
  },
  {
    question: "Do you come to my location?",
    answer:
      "Yes! We offer convenient valet service throughout San Antonio. We come to your home, office, or any location that works for you. No need to disrupt your schedule.",
  },
  {
    question: "How much is the deposit to book?",
    answer:
      "We require a 20% deposit to secure your appointment. This reserves your time slot and ensures our team is scheduled properly. The remaining 80% is due when service is completed.",
  },
  {
    question: "How often should I get my car detailed?",
    answer:
      "We recommend full detailing every 3-6 months for optimal protection and appearance. Regular maintenance details help preserve your vehicle's value and keep it looking new.",
  },
  {
    question: "What vehicles do you service?",
    answer:
      "We detail all types of vehicles including sedans, SUVs, trucks, luxury cars, sports cars, and even RVs. No vehicle is too big or too small.",
  },
  {
    question: "Why do you donate to charity?",
    answer:
      "We believe in giving back to our community. 10% of all profits go to Junior Achievement of South Texas, helping local children learn financial literacy, business skills, and entrepreneurship. Your service makes a difference.",
  },
  {
    question: "Are you certified?",
    answer:
      "Yes, we are IDA (International Detailing Association) certified with over 10 years of professional experience. You can trust your vehicle is in expert hands.",
  },
]

const pricingTiers = [
  {
    name: "Basic Detail",
    basePrice: 150,
    features: ["Exterior wash & wax", "Interior vacuum", "Window cleaning", "Tire shine"],
  },
  {
    name: "Complete Detail",
    basePrice: 300,
    features: ["Deep interior cleaning", "Paint polish", "Leather conditioning", "Engine bay"],
  },
  {
    name: "Premium Detail",
    basePrice: 500,
    features: ["Everything in Complete", "Clay bar treatment", "Headlight restoration", "Premium sealant"],
  },
]

export default function AutoDetailingLandingPage() {
  return (
    <main className="min-h-screen">
      <StickyCTA phoneNumber="(726) 207-1007" ctaText="Book Now" ctaLink="#hero-form" />

      <HeroWithForm
        serviceName="Auto Detailing"
        serviceSlug="auto-detailing"
        headline="Professional Auto Detailing in San Antonio"
        subheadline="Complete interior and exterior detailing that makes your vehicle look showroom new. IDA certified with valet convenience."
        benefits={[
          "Complete interior and exterior detailing service",
          "IDA certified professionals with 10+ years experience",
          "Valet service - we come to your location in San Antonio",
          "Makes your car look and feel brand new",
          "10% of profits support Junior Achievement of South Texas",
        ]}
        imageUrl="/professional-auto-detailing-exterior-wash-san-anto.jpg"
      />

      <TrustBadges />

      <BenefitsGrid />

      <BeforeAfterGallery
        beforeImage="/dirty-car-interior-and-exterior-before-detailing.jpg"
        afterImage="/professional-auto-detailing-exterior-wash-san-anto.jpg"
        title="Complete Transformation"
        description="See how our complete detailing service restores your vehicle"
      />

      <ServiceCalculator serviceName="Auto Detailing" pricingTiers={pricingTiers} depositPercentage={20} />

      <ProcessTimeline steps={processSteps} />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection faqs={faqs} />

      <DepositCTA />
    </main>
  )
}
