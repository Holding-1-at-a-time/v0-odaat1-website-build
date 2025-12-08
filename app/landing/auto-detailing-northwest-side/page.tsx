import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { LocationSpecificContent } from "@/components/landing/location-specific-content"
import { ServiceCalculator } from "@/components/landing/service-calculator"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { TrustBadges } from "@/components/landing/trust-badges"
import { StickyCTA } from "@/components/landing/sticky-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Auto Detailing Northwest Side San Antonio | Valet Service",
  description:
    "Complete auto detailing on Northwest Side San Antonio. Interior & exterior service. Valet to your home or office. IDA certified. Book (726) 207-1007",
  keywords: [
    "auto detailing northwest side",
    "car detailing 78249",
    "mobile detailing northwest",
    "valet detailing san antonio",
  ],
}

const pricingTiers = [
  { name: "Basic", basePrice: 150, features: ["Exterior wash", "Interior vacuum", "Windows"] },
  { name: "Complete", basePrice: 300, features: ["Deep clean", "Polish", "Leather care"] },
  { name: "Premium", basePrice: 500, features: ["Everything", "Clay bar", "Headlights"] },
]

const faqs = [
  {
    question: "Do you service the Northwest Side?",
    answer:
      "Yes! We provide valet service throughout Northwest Side including Medical Center, Bandera, Helotes, and all surrounding areas. We come to you.",
  },
  {
    question: "What's included in complete detailing?",
    answer:
      "Complete detailing includes exterior hand wash, wax, paint polish, interior deep clean, vacuum, leather conditioning, window cleaning, and tire dressing.",
  },
  {
    question: "How much is the deposit?",
    answer:
      "We require a 20% deposit to book your appointment. This secures your time slot and ensures proper team scheduling.",
  },
  {
    question: "How long does it take?",
    answer:
      "Full detailing takes 4-6 hours depending on vehicle size and condition. We work efficiently while maintaining exceptional quality standards.",
  },
]

export default function AutoDetailingNorthwestSidePage() {
  return (
    <main className="min-h-screen">
      <StickyCTA phoneNumber="(726) 207-1007" ctaText="Book Now" ctaLink="#hero-form" />

      <HeroWithForm
        serviceName="Auto Detailing"
        serviceSlug="auto-detailing"
        headline="Auto Detailing Northwest Side San Antonio"
        subheadline="Complete interior and exterior detailing with valet service to your Northwest Side home or office."
        benefits={[
          "Valet service throughout Northwest Side",
          "Complete interior & exterior detail",
          "IDA certified professionals",
          "All vehicle types serviced",
          "10% profits to Junior Achievement",
        ]}
        imageUrl="/professional-auto-detailing-exterior-wash-san-anto.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Northwest Side"
        landmarksServed={["Medical Center", "Bandera Road", "Helotes", "Leon Valley", "UTSA area"]}
        averageResponseTime="2-3 hours"
        popularServices={["Auto Detailing", "Interior Cleaning", "Exterior Wash"]}
      />

      <ServiceCalculator serviceName="Auto Detailing" pricingTiers={pricingTiers} depositPercentage={20} />

      <BenefitsGrid />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection faqs={faqs} />
    </main>
  )
}
