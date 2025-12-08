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
  title: "Ceramic Coating San Antonio | Professional Protection - One Detail At A Time",
  description:
    "Premium ceramic coating services in San Antonio. 10+ years experience, IDA certified. Valet service available. 10% of profits support local children's charity.",
  keywords: [
    "ceramic coating san antonio",
    "paint protection",
    "car ceramic coating",
    "stone oak ceramic coating",
    "professional detailing",
  ],
  openGraph: {
    title: "Ceramic Coating San Antonio | One Detail At A Time",
    description: "Premium ceramic coating with valet service. Book your appointment today!",
    type: "website",
  },
}

const processSteps = [
  {
    step: 1,
    title: "Inspection & Consultation",
    description: "We assess your vehicle's paint condition and discuss your protection goals and expectations.",
  },
  {
    step: 2,
    title: "Paint Decontamination",
    description: "Deep cleaning to remove all contaminants, ensuring a perfect surface for coating application.",
  },
  {
    step: 3,
    title: "Paint Correction",
    description: "Remove swirls, scratches, and imperfections for a flawless base that maximizes coating performance.",
  },
  {
    step: 4,
    title: "Ceramic Coating Application",
    description: "Professional application of premium ceramic coating in controlled environment for optimal bonding.",
  },
  {
    step: 5,
    title: "Curing & Final Inspection",
    description: "Allow proper curing time and conduct thorough inspection to ensure perfect results.",
  },
  {
    step: 6,
    title: "Maintenance Guide",
    description: "Receive detailed care instructions to maintain your coating and maximize its longevity.",
  },
]

const faqs = [
  {
    question: "How long does ceramic coating last?",
    answer:
      "Our professional ceramic coatings last 2-5 years depending on the product chosen and maintenance. Premium coatings offer longer durability and stronger protection.",
  },
  {
    question: "What are the benefits of ceramic coating?",
    answer:
      "Ceramic coating provides superior paint protection against UV rays, chemicals, bird droppings, and scratches. It creates a hydrophobic surface that repels water and makes washing easier, while adding incredible gloss and depth to your paint.",
  },
  {
    question: "Do you offer valet service?",
    answer:
      "Yes! We come to your home, office, or preferred location throughout San Antonio. Our valet service means you don't waste time driving to a shop. We handle everything on-site.",
  },
  {
    question: "How much is the deposit?",
    answer:
      "We require a 20% deposit to secure your appointment. This ensures your time slot is reserved and allows us to properly schedule our team. The remaining balance is due upon service completion.",
  },
  {
    question: "How long does the ceramic coating process take?",
    answer:
      "A full ceramic coating service typically takes 2-3 days, including paint correction, coating application, and curing time. We'll provide a detailed timeline during your consultation.",
  },
  {
    question: "Can ceramic coating be applied to any vehicle?",
    answer:
      "Yes! Ceramic coating can be applied to cars, trucks, SUVs, motorcycles, and even RVs. We work with all vehicle types and paint conditions.",
  },
  {
    question: "What's included in the charity donation?",
    answer:
      "10% of all our profits go directly to Junior Achievement of South Texas, a local children's charity that teaches financial literacy, work readiness, and entrepreneurship to students. Your service helps educate local children.",
  },
  {
    question: "Do you offer warranties on ceramic coating?",
    answer:
      "Yes, we offer manufacturer warranties ranging from 2-5 years depending on the coating product chosen. We'll discuss warranty options during your consultation.",
  },
]

const pricingTiers = [
  { name: "Standard", basePrice: 600, features: ["2-year warranty", "Single layer", "Basic hydrophobic effect"] },
  {
    name: "Premium",
    basePrice: 1200,
    features: ["3-year warranty", "2 layers", "Enhanced gloss", "Water spot resistance"],
  },
  {
    name: "Elite",
    basePrice: 1800,
    features: ["5-year warranty", "3 layers", "Maximum protection", "Self-healing properties"],
  },
]

export default function CeramicCoatingLandingPage() {
  return (
    <main className="min-h-screen">
      <StickyCTA phoneNumber="(726) 207-1007" ctaText="Get Free Quote" ctaLink="#hero-form" />

      <HeroWithForm
        serviceName="Ceramic Coating"
        serviceSlug="ceramic-coating"
        headline="Premium Ceramic Coating in San Antonio"
        subheadline="Protect your investment with professional-grade ceramic coating. Long-lasting shine, superior protection, and valet convenience."
        benefits={[
          "2-5 year protection against scratches, UV, and chemicals",
          "Hydrophobic coating makes washing effortless",
          "Enhances gloss and depth of your paint",
          "Valet service - we come to you anywhere in San Antonio",
          "10% of profits support local children's education",
        ]}
        imageUrl="/luxury-car-ceramic-coating-shine-professional-deta.jpg"
      />

      <TrustBadges />

      <BenefitsGrid />

      <BeforeAfterGallery
        beforeImage="/car-paint-before-ceramic-coating-oxidized-dull.jpg"
        afterImage="/luxury-car-ceramic-coating-shine-professional-deta.jpg"
        title="See the Transformation"
        description="Our ceramic coating delivers stunning results that last for years"
      />

      <ServiceCalculator serviceName="Ceramic Coating" pricingTiers={pricingTiers} depositPercentage={20} />

      <ProcessTimeline steps={processSteps} />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection faqs={faqs} />

      <DepositCTA />
    </main>
  )
}
