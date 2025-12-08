import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { LocationSpecificContent } from "@/components/landing/location-specific-content"
import { CharityMission } from "@/components/landing/charity-mission"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { TrustBadges } from "@/components/landing/trust-badges"
import { StickyCTA } from "@/components/landing/sticky-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Ceramic Coating Downtown San Antonio | Valet Service - One Detail At A Time",
  description:
    "Premium ceramic coating for Downtown San Antonio vehicles. Convenient valet service to your condo, office, or parking garage. IDA certified. Book now!",
  keywords: [
    "ceramic coating downtown san antonio",
    "downtown sa paint protection",
    "valet ceramic coating",
    "mobile detailing downtown",
  ],
}

const faqs = [
  {
    question: "Do you service downtown high-rise buildings?",
    answer:
      "Yes! We provide valet service to condos, apartments, office buildings, and parking garages throughout Downtown San Antonio. We'll come to your location.",
  },
  {
    question: "How long does ceramic coating take?",
    answer:
      "Ceramic coating typically takes 2-3 days including prep, application, and curing. We can work around your schedule for convenient drop-off and pickup times.",
  },
  {
    question: "What's the deposit requirement?",
    answer:
      "We require a 20% deposit to secure your appointment. This reserves your time slot and ensures our team is properly scheduled.",
  },
  {
    question: "Why choose ceramic coating over wax?",
    answer:
      "Ceramic coating lasts 2-5 years versus wax lasting just weeks. It provides superior protection against UV, chemicals, scratches, and creates a permanent hydrophobic layer.",
  },
]

export default function CeramicCoatingDowntownPage() {
  return (
    <main className="min-h-screen">
      <StickyCTA phoneNumber="(726) 207-1007" ctaText="Get Quote" ctaLink="#hero-form" />

      <HeroWithForm
        serviceName="Ceramic Coating"
        serviceSlug="ceramic-coating"
        headline="Ceramic Coating Downtown San Antonio"
        subheadline="Protect your vehicle with premium ceramic coating. Valet service to your downtown condo, office, or parking garage."
        benefits={[
          "Valet service to all Downtown SA locations",
          "2-5 year paint protection",
          "Hydrophobic water-beading effect",
          "IDA certified professionals",
          "10% profits to Junior Achievement",
        ]}
        imageUrl="/luxury-car-ceramic-coating-shine-professional-deta.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Downtown"
        landmarksServed={["The Tobin Center", "Hemisfair", "Pearl District", "River Walk", "Alamo", "Travis Park"]}
        averageResponseTime="Under 2 hours"
        popularServices={["Ceramic Coating", "Paint Correction", "Interior Detailing"]}
      />

      <BenefitsGrid />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection faqs={faqs} />
    </main>
  )
}
