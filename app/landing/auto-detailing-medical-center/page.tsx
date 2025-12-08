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
      before: "/auto-detailing-before-medical-center.jpg",
      after: "/auto-detailing-after-medical-center.jpg",
      title: "Complete Auto Detail",
      location: "Medical Center",
    },
  ]
  const steps = [
    {
      step: 1,
      title: "Free Valet Pickup",
      description: "We pick up from your Medical Center workplace or home",
    },
    {
      step: 2,
      title: "Exterior Hand Wash",
      description: "Thorough hand wash with pH-balanced soap",
    },
    {
      step: 3,
      title: "Interior Deep Clean",
      description: "Vacuum, steam clean, condition all surfaces",
    },
    {
      step: 4,
      title: "Detail & Polish",
      description: "Windows, trim, wheels, and paint protection",
    },
    {
      step: 5,
      title: "Final Inspection",
      description: "Quality check and touch-ups",
    },
    {
      step: 6,
      title: "Free Valet Return",
      description: "Vehicle delivered back to Medical Center",
    },
  ]

  const faqs = [
    {
      question: "Do you provide valet service to Medical Center hospitals?",
      answer:
        "Yes! We offer complimentary valet pickup and delivery to all Medical Center locations including UTHSCSA, Methodist Hospital, University Hospital, and UT Health. Perfect for busy healthcare professionals.",
    },
    {
      question: "How long does auto detailing take?",
      answer:
        "A complete auto detail typically takes 4-6 hours. We work around your schedule and can have your vehicle ready when you get off shift.",
    },
    {
      question: "What makes your service ideal for Medical Center professionals?",
      answer:
        "Our valet service eliminates the hassle of driving to a detail shop. We come to your workplace, home, or any Medical Center location. We're also flexible with timing to accommodate shift work.",
    },
    {
      question: "How much is the deposit to book?",
      answer:
        "We require a 20% deposit to secure your appointment. This reserves your time slot and ensures our team is scheduled properly. The remaining 80% is due when service is completed.",
    },
    {
      question: "Do you detail luxury vehicles?",
      answer:
        "Absolutely! We regularly service BMW, Mercedes, Lexus, Audi, and other luxury vehicles. Our IDA-certified team has the expertise to handle high-end vehicles safely.",
    },
    {
      question: "Can you remove medical equipment smells?",
      answer:
        "Yes, our interior deep cleaning includes odor elimination treatments that can remove various odors including those from medical environments, food, pets, and more.",
    },
    {
      question: "Do you support any charities?",
      answer:
        "Yes, 10% of all profits go to Junior Achievement of South Texas, helping local children learn financial literacy and business skills. Your service makes a difference in the community.",
    },
    {
      question: "Are you certified professionals?",
      answer:
        "Yes, we are IDA (International Detailing Association) certified with over 10 years of professional experience. Your vehicle is in expert hands.",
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
        serviceName="Auto Detailing"
        serviceSlug="auto-detailing"
        headline="Auto Detailing for Medical Center Professionals"
        subheadline="Complete interior and exterior detailing with free valet service. Perfect for busy healthcare professionals. IDA certified, 10% to charity."
        benefits={[
          "Complete interior and exterior detailing service",
          "IDA certified professionals with 10+ years experience",
          "Valet service - we come to your Medical Center location",
          "Perfect for busy healthcare professionals",
          "10% of profits support Junior Achievement of South Texas",
        ]}
        imageUrl="/professional-auto-detailing-exterior-wash-san-anto.jpg"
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

      <ProcessTimeline steps={steps} />

      <CharityMission />

      <TestimonialsCarousel />

      <FAQSection faqs={faqs} />

      <DepositCTA />
    </>
  )
}
