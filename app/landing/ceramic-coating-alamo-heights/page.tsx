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
  title: "Ceramic Coating Alamo Heights | Luxury Auto Protection San Antonio",
  description:
    "Premium ceramic coating in Alamo Heights, San Antonio. Protect your luxury vehicle with 9H hardness coating. IDA certified, free valet service. Book now!",
  alternates: {
    canonical: "https://odaat1.com/landing/ceramic-coating-alamo-heights",
  },
}

export default function CeramicCoatingAlamoHeightsPage() {
  const beforeAfterImages = [
    {
      before: "/luxury-car-ceramic-coating-shine-professional-deta.jpg",
      after: "/luxury-car-ceramic-coating-shine-professional-deta.jpg",
      title: "Mercedes S-Class Ceramic Coating",
      location: "Alamo Heights",
    },
  ]

  const steps = [
    {
      title: "Free Valet Pickup",
      description: "We pick up your vehicle from your Alamo Heights residence",
      duration: "15 mins",
    },
    {
      title: "Paint Decontamination",
      description: "Deep cleaning to remove all contaminants",
      duration: "2 hours",
    },
    {
      title: "Paint Correction",
      description: "Remove swirls and scratches for perfect finish",
      duration: "4-6 hours",
    },
    {
      title: "Ceramic Application",
      description: "9H hardness coating applied in controlled environment",
      duration: "3-4 hours",
    },
    {
      title: "Curing & Inspection",
      description: "Professional curing and quality assurance",
      duration: "24 hours",
    },
    {
      title: "Free Valet Return",
      description: "Your vehicle delivered back to Alamo Heights",
      duration: "15 mins",
    },
  ]

  return (
    <>
      <JsonLdSchema type="service" />
      <StickyCTA />

      <HeroWithForm
        title="Luxury Ceramic Coating in Alamo Heights"
        subtitle="Protect your premium vehicle with professional 9H ceramic coating. Serving Alamo Heights with IDA certified expertise, complimentary valet service, and charitable giving."
        serviceName="Ceramic Coating"
        serviceSlug="ceramic-coating"
        backgroundImage="/luxury-car-ceramic-coating-shine-professional-deta.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Alamo Heights"
        distance="20 minutes"
        landmarks={[
          "Broadway Street",
          "Alamo Heights High School",
          "Olmos Park",
          "Lincoln Heights",
          "Terrell Hills",
          "Cambridge neighborhood",
        ]}
        serviceName="Ceramic Coating"
      />

      <BeforeAfterGallery images={beforeAfterImages} serviceName="Ceramic Coating" />

      <BenefitsGrid />

      <ServiceCalculator serviceName="Ceramic Coating" basePrice={800} />

      <ProcessTimeline
        title="Our Alamo Heights Ceramic Coating Process"
        subtitle="White-glove service for luxury vehicles"
        steps={steps}
      />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection serviceName="Ceramic Coating" />

      <DepositCTA serviceName="Ceramic Coating" />
    </>
  )
}
