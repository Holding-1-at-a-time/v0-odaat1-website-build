import { HeroWithForm } from "@/components/landing/hero-with-form"
import { BenefitsGrid } from "@/components/landing/benefits-grid"
import { LocationSpecificContent } from "@/components/landing/location-specific-content"
import { CharityMission } from "@/components/landing/charity-mission"
import { FAQSection } from "@/components/landing/faq-section"
import { TrustBadges } from "@/components/landing/trust-badges"
import { StickyCTA } from "@/components/landing/sticky-cta"
import type { Metadata } from "next"

interface LocationContentProps {
  neighborhood: string;
  landmarksServed: string[];
  averageResponseTime: string;
  popularServices: string[
  // Add the landmarksServed property here
}

interface ExtendedLocationContentProps extends LocationContentProps {
  landmarksServed: string[];
}

export const metadata: Metadata = {
  title: "Interior Deep Cleaning Stone Oak | Professional Detailing",
  description:
    "Deep interior cleaning in Stone Oak. Remove stains, odors, pet hair. Steam cleaning. Valet service to your home. Book (726) 207-1007",
  keywords: [
    "interior detailing stone oak",
    "deep cleaning 78258",
    "upholstery cleaning stone oak",
    "car interior san antonio",
  ],
}

const faqs = [
  {
    question: "Do you come to Stone Oak homes?",
    answer:
      "Yes! We provide convenient valet service throughout Stone Oak, including all subdivisions and neighborhoods. We bring our professional equipment to you.",
  },
  {
    question: "Can you remove pet hair and odors?",
    answer:
      "We use specialized tools and techniques for thorough pet hair removal and professional odor elimination treatments for lasting freshness.",
  },
  {
    question: "What's the deposit to book?",
    answer:
      "A 20% deposit secures your interior detailing appointment. This reserves your time slot and ensures proper scheduling.",
  },
  {
    question: "Do you steam clean interiors?",
    answer:
      "Yes, we use professional steam cleaning equipment to deep clean upholstery, carpets, and all interior surfaces for superior results.",
  },
]

export default function InteriorDeepCleansingStoneOakPage() {
  return (
    <main className="min-h-screen">
      <StickyCTA phoneNumber="(726) 207-1007" ctaText="Get Quote" ctaLink="#hero-form" />

      <HeroWithForm
        serviceName="Interior Deep Cleansing"
        serviceSlug="interior-deep-cleansing"
        headline="Interior Deep Cleansing Stone Oak"
        subheadline="Professional interior detailing with steam cleaning, stain removal, and odor elimination. Valet service to your Stone Oak home."
        benefits={[
          "Valet service throughout Stone Oak",
          "Steam clean all interior surfaces",
          "Remove stains, pet hair, odors",
          "Leather conditioning included",
          "10% profits to local children's charity",
        ]}
        imageUrl="/professional-car-interior-cleaning-steam-detailing.jpg"
      />

      <TrustBadges />

      <LocationSpecificContent
        neighborhood="Stone Oak"
        landmarksServed={["Stone Oak Parkway", "Sonterra", "The Rim", "Rolling Oaks Mall", "Stone Oak Elementary"]}
        averageResponseTime="Same day or next day"
        popularServices={["Interior Deep Cleaning", "Pet Hair Removal", "Odor Elimination"]}
      />

      <BenefitsGrid />

      <CharityMission />

      <FAQSection faqs={faqs} />
    </main>
  )
}
