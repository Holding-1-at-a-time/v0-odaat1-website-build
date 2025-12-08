import type { Metadata } from "next"
import { HeroWithForm } from "@/components/landing/hero-with-form"
import { TrustBadges } from "@/components/landing/trust-badges"
import { BeforeAfterGallery } from "@/components/landing/before-after-gallery"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { ServiceCalculator } from "@/components/landing/service-calculator"
import { ProcessTimeline } from "@/components/landing/process-timeline"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { LocationSpecificContent } from "@/components/landing/location-specific-content"
import { FAQSection } from "@/components/landing/faq-section"
import { DepositCTA } from "@/components/landing/deposit-cta"
import { StickyCTA } from "@/components/landing/sticky-cta"
import { ServiceSchema } from "@/components/json-ld-schema"

export const metadata: Metadata = {
  title: "Auto Detailing Medical Center | Professional Car Detailing San Antonio",
  description:
    "Complete auto detailing in Medical Center, San Antonio. Interior & exterior cleaning. IDA certified, free valet service to UTHSCSA, hospitals. Book now!",
  alternates: {
    canonical: "https://odaat1.com/landing/auto-detailing-medical-center",
  },
}

export default function AutoDetailingMedicalCenterPage() {
  const beforeAfterImages = [
    {
      before: "/professional-auto-detailing-exterior-wash-san-anto.jpg",
      after: "/professional-auto-detailing-exterior-wash-san-anto.jpg",
      title: "Complete Auto Detail",
      location: "Medical Center",
    },
  ]

  const steps = [
    {
      title: "Free Valet Pickup",
      description: "We pick up from your Medical Center workplace or home",
      duration: "15 mins",
    },
    {
      title: "Exterior Hand Wash",
      description: "Thorough hand wash with pH-balanced soap",
      duration: "45 mins",
    },
    {
      title: "Interior Deep Clean",
      description: "Vacuum, steam clean, condition all surfaces",
      duration: "2-3 hours",
    },
    {
      title: "Detail & Polish",
      description: "Windows, trim, wheels, and paint protection",
      duration: "1-2 hours",
    },
    {
      title: "Final Inspection",
      description: "Quality check and touch-ups",
      duration: "30 mins",
    },
    {
      title: "Free Valet Return",
      description: "Vehicle delivered back to Medical Center",
      duration: "15 mins",
    },
  ]

  return (
    <>
      <ServiceSchema
        serviceName="Auto Detailing"
        serviceSlug="auto-detailing"
        description="Complete auto detailing in Medical Center, San Antonio. Interior & exterior cleaning with free valet service."
        price="200"
      />
      <StickyCTA />

      <HeroWithForm
        title="Auto Detailing for Medical Center Professionals"
        subtitle="Complete interior and exterior detailing with free valet service. Perfect for busy healthcare professionals. IDA certified, 10% to charity."
        serviceName="Auto Detailing"
        serviceSlug="auto-detailing"
        backgroundImage="/professional-auto-detailing-exterior-wash-san-anto.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Medical Center"
        distance="18 minutes"
        landmarks={[
          "UTHSCSA",
          "Methodist Hospital",
          "University Hospital",
          "UT Health",
          "Oak Hills",
          "Balcones Heights",
        ]}
        serviceName="Auto Detailing"
      />

      <BeforeAfterGallery images={beforeAfterImages} serviceName="Auto Detailing" />

      <BenefitsGrid />

      <ServiceCalculator serviceName="Auto Detailing" basePrice={200} />

      <ProcessTimeline
        title="Our Medical Center Auto Detailing Process"
        subtitle="Convenient service for busy professionals"
        steps={steps}
      />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection serviceName="Auto Detailing" />

      <DepositCTA serviceName="Auto Detailing" />
    </>
  )
}
