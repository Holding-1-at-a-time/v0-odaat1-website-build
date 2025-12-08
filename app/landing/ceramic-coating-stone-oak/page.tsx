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
import { JsonLdSchema } from "@/components/json-ld-schema"

export const metadata: Metadata = {
  title: "Ceramic Coating Stone Oak | Professional Auto Protection San Antonio",
  description:
    "Premium ceramic coating in Stone Oak, San Antonio. IDA certified, free valet service, 10% to charity. Protect your vehicle with 9H hardness coating. Book now!",
  alternates: {
    canonical: "https://odaat1.com/landing/ceramic-coating-stone-oak",
  },
}

export default function CeramicCoatingStoneOakPage() {
  const beforeAfterImages = [
    {
      before: "/luxury-car-ceramic-coating-shine-professional-deta.jpg",
      after: "/luxury-car-ceramic-coating-shine-professional-deta.jpg",
      title: "BMW X5 Ceramic Coating",
      location: "Stone Oak",
    },
  ]

  const steps = [
    {
      title: "Free Valet Pickup",
      description: "We pick up your vehicle from your Stone Oak home or office",
      duration: "15 mins",
    },
    {
      title: "Paint Decontamination",
      description: "Deep cleaning to remove all contaminants and prepare surface",
      duration: "2 hours",
    },
    {
      title: "Paint Correction",
      description: "Remove swirls and scratches for perfect surface",
      duration: "4-6 hours",
    },
    {
      title: "Ceramic Application",
      description: "9H hardness coating applied in multiple layers",
      duration: "3-4 hours",
    },
    {
      title: "Curing & Inspection",
      description: "Professional curing and quality inspection",
      duration: "24 hours",
    },
    {
      title: "Free Valet Return",
      description: "Your vehicle delivered back to you in Stone Oak",
      duration: "15 mins",
    },
  ]

  return (
    <>
      <JsonLdSchema type="service" />
      <StickyCTA />

      <HeroWithForm
        title="Premium Ceramic Coating in Stone Oak"
        subtitle="Protect your vehicle with professional 9H ceramic coating. IDA certified technicians, free valet service to your Stone Oak location, and 10% of profits support Junior Achievement."
        serviceName="Ceramic Coating"
        serviceSlug="ceramic-coating"
        backgroundImage="/luxury-car-ceramic-coating-shine-professional-deta.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Stone Oak"
        distance="15 minutes"
        landmarks={[
          "Stone Oak Parkway",
          "Sonterra Blvd",
          "The Rim Shopping Center",
          "TPC San Antonio",
          "Wilderness Oak",
          "Canyon Springs",
        ]}
        serviceName="Ceramic Coating"
      />

      <BeforeAfterGallery images={beforeAfterImages} serviceName="Ceramic Coating" />

      <BenefitsGrid />

      <ServiceCalculator serviceName="Ceramic Coating" basePrice={800} />

      <ProcessTimeline
        title="Our Stone Oak Ceramic Coating Process"
        subtitle="What to expect when you book with us"
        steps={steps}
      />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection serviceName="Ceramic Coating" />

      <DepositCTA serviceName="Ceramic Coating" />
    </>
  )
}
