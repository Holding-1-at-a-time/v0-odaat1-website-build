import { HeroWithForm } from "@/components/landing/hero-with-form"
import { LocationSpecificContent } from "@/components/landing/location-specific-content"
import { TrustBadges } from "@/components/landing/trust-badges"
import { ServiceCalculator } from "@/components/landing/service-calculator"
import { RelatedServices } from "@/components/landing/related-services"
import { CharityMission } from "@/components/landing/charity-mission"
import { FAQSection } from "@/components/landing/faq-section"
import { StickyCTA } from "@/components/landing/sticky-cta"
import { ConversionTracking } from "@/components/landing/conversion-tracking"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Ceramic Coating Medical Center San Antonio | Valet Service",
  description:
    "Premium ceramic coating for Medical Center professionals. Valet service to your hospital, clinic, or office. IDA certified. Book (726) 207-1007",
  keywords: [
    "ceramic coating medical center",
    "paint protection medical district",
    "valet detailing medical center",
    "car coating 78229",
  ],
}

const pricingTiers = [
  { name: "Standard", basePrice: 600, features: ["2-year warranty", "Single layer", "Basic hydrophobic"] },
  { name: "Premium", basePrice: 1200, features: ["3-year warranty", "2 layers", "Enhanced gloss"] },
  { name: "Elite", basePrice: 1800, features: ["5-year warranty", "3 layers", "Maximum protection"] },
]

const relatedServices = [
  {
    name: "Paint Correction",
    slug: "paint-correction",
    description: "Remove swirls and scratches before ceramic coating",
    benefit: "Perfect paint surface maximizes ceramic coating performance and longevity",
  },
  {
    name: "Interior Deep Cleansing",
    slug: "interior-deep-cleansing",
    description: "Complete interior detail while coating cures",
    benefit: "Total vehicle transformation inside and out in one service",
  },
  {
    name: "Headlight Restoration",
    slug: "headlight-restoration",
    description: "Restore clarity and brightness to foggy headlights",
    benefit: "Complete exterior refresh with paint and headlight protection",
  },
]

const faqs = [
  {
    question: "Do you service Medical Center area hospitals and offices?",
    answer:
      "Yes! We provide convenient valet service to all Medical Center locations including hospitals, clinics, medical offices, and parking facilities. We come to you.",
  },
  {
    question: "How long does ceramic coating take?",
    answer:
      "Ceramic coating takes 2-3 days including prep, application, and curing. We can coordinate pickup/drop-off around your work schedule.",
  },
  {
    question: "What's the deposit?",
    answer: "A 20% deposit secures your ceramic coating appointment and reserves your time slot.",
  },
  {
    question: "Is ceramic coating worth it?",
    answer:
      "Ceramic coating provides 2-5 years of superior protection, reduces washing time, maintains resale value, and keeps your car looking new with minimal effort.",
  },
]

export default function CeramicCoatingMedicalCenterPage() {
  return (
    <main className="min-h-screen">
      <ConversionTracking serviceName="Ceramic Coating" neighborhood="Medical Center" />
      <StickyCTA phoneNumber="(726) 207-1007" ctaText="Get Quote" ctaLink="#hero-form" />

      <HeroWithForm
        serviceName="Ceramic Coating"
        serviceSlug="ceramic-coating"
        headline="Ceramic Coating Medical Center San Antonio"
        subheadline="Premium paint protection for busy medical professionals. Valet service to your hospital, clinic, or office."
        benefits={[
          "Valet service throughout Medical Center area",
          "2-5 year protection against damage",
          "Flexible scheduling around your shifts",
          "IDA certified professionals",
          "10% profits support local children's education",
        ]}
        imageUrl="/luxury-car-ceramic-coating-shine-professional-deta.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Medical Center"
        landmarksServed={[
          "UT Health San Antonio",
          "University Hospital",
          "Methodist Hospital",
          "Baptist Medical Center",
          "South Texas Medical Center",
        ]}
        averageResponseTime="2-3 hours"
        popularServices={["Ceramic Coating", "Paint Correction", "Auto Detailing"]}
      />

      <ServiceCalculator serviceName="Ceramic Coating" pricingTiers={pricingTiers} depositPercentage={20} />

      <RelatedServices currentService="Ceramic Coating" relatedServices={relatedServices} />

      <CharityMission />

      <FAQSection faqs={faqs} />
    </main>
  )
}
