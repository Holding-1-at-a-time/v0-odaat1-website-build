import { HeroWithForm } from "@/components/landing/hero-with-form"
import { LocationSpecificContent } from "@/components/landing/location-specific-content"
import { TrustBadges } from "@/components/landing/trust-badges"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { RelatedServices } from "@/components/landing/related-services"
import { TestimonialsCarousel } from "@/components/landing/testimonials-carousel"
import { FAQSection } from "@/components/landing/faq-section"
import { StickyCTA } from "@/components/landing/sticky-cta"
import { ConversionTracking } from "@/components/landing/conversion-tracking"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Auto Detailing Northeast Side San Antonio | Mobile Valet Service",
  description:
    "Complete auto detailing on San Antonio's Northeast Side. Interior & exterior service. Valet to your home or office. IDA certified. (726) 207-1007",
  keywords: [
    "auto detailing northeast side",
    "car detailing 78217",
    "mobile detailing windcrest",
    "valet detailing live oak",
  ],
}

const relatedServices = [
  {
    name: "Pet Hair Removal",
    slug: "pet-hair-removal",
    description: "Complete pet hair extraction from all surfaces",
    benefit: "Essential add-on for pet owners - we specialize in thorough pet hair removal",
  },
  {
    name: "Odor Elimination",
    slug: "odor-elimination",
    description: "Professional odor removal and sanitization",
    benefit: "Combine with detailing for completely fresh, clean interior",
  },
  {
    name: "Ceramic Coating",
    slug: "ceramic-coating",
    description: "Long-lasting paint protection after detailing",
    benefit: "Maintain your freshly detailed car with 2-5 year protection",
  },
]

const faqs = [
  {
    question: "Do you service the entire Northeast Side?",
    answer:
      "Yes! We provide valet service throughout Northeast San Antonio including Windcrest, Live Oak, Universal City, Kirby, Converse, and all surrounding areas.",
  },
  {
    question: "What's included in full detailing?",
    answer:
      "Complete detailing includes exterior hand wash, wax, paint polish, interior deep clean, vacuum, leather conditioning, window cleaning, tire dressing, and engine bay detail.",
  },
  {
    question: "How much is the deposit?",
    answer: "We require a 20% deposit to secure your appointment and ensure proper team scheduling.",
  },
  {
    question: "Do you detail large vehicles?",
    answer: "Yes! We detail all vehicle types including trucks, SUVs, vans, and RVs. Pricing varies by size.",
  },
]

export default function AutoDetailingNortheastSidePage() {
  return (
    <main className="min-h-screen">
      <ConversionTracking serviceName="Auto Detailing" neighborhood="Northeast Side" />
      <StickyCTA phoneNumber="(726) 207-1007" ctaText="Book Now" ctaLink="#hero-form" />

      <HeroWithForm
        serviceName="Auto Detailing"
        serviceSlug="auto-detailing"
        headline="Auto Detailing Northeast Side San Antonio"
        subheadline="Complete interior and exterior detailing with convenient valet service to your Northeast Side home or office."
        benefits={[
          "Valet service throughout Northeast Side",
          "Complete interior & exterior detailing",
          "IDA certified with 10+ years experience",
          "All vehicle types welcomed",
          "10% profits to Junior Achievement",
        ]}
        imageUrl="/professional-auto-detailing-exterior-wash-san-anto.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Northeast Side"
        landmarksServed={["Windcrest", "Live Oak", "Universal City", "Kirby", "Converse", "AT&T Center"]}
        averageResponseTime="2-4 hours"
        popularServices={["Auto Detailing", "Pet Hair Removal", "Interior Deep Cleaning"]}
      />

      <BenefitsGrid />

      <RelatedServices currentService="Auto Detailing" relatedServices={relatedServices} />

      <TestimonialsCarousel />

      <FAQSection faqs={faqs} />
    </main>
  )
}
