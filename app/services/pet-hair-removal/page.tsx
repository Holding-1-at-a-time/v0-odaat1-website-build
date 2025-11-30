import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Phone, MapPin, Star, CheckCircle2 } from "lucide-react"
import { Breadcrumb } from "@/components/breadcrumb"
import { CTASection } from "@/components/cta-section"
import { ServiceSchema } from "@/components/json-ld-schema"

export const metadata: Metadata = {
  title: "Pet Hair Removal San Antonio | Professional Interior Detailing | One Detail At A Time",
  description:
    "Expert pet hair removal service in San Antonio TX. Deep cleaning for vehicles with pets. Remove stubborn pet hair, dander, and odors. Serving Stone Oak, Alamo Heights. Book today!",
  keywords: [
    "pet hair removal san antonio",
    "dog hair car cleaning",
    "pet dander removal",
    "interior detailing pets",
    "stone oak pet hair removal",
  ],
  alternates: {
    canonical: "https://odaat1.com/services/pet-hair-removal",
  },
}

export default function PetHairRemovalPage() {
  const clusterTopics = [
    { title: "Best Pet Hair Removal Tools", href: "/services/pet-hair-removal/tools" },
    { title: "Pet Hair vs Regular Vacuuming", href: "/services/pet-hair-removal/pet-vs-regular" },
    { title: "Pet Odor Elimination", href: "/services/pet-hair-removal/odor-removal" },
    { title: "Pet Hair Prevention Tips", href: "/services/pet-hair-removal/prevention" },
    { title: "Upholstery Deep Cleaning", href: "/services/pet-hair-removal/upholstery" },
    { title: "Book Pet Hair Removal", href: "/booking?service=pet-hair-removal" },
  ]

  return (
    <>
      <ServiceSchema serviceName="Pet Hair Removal" serviceSlug="pet-hair-removal" />

      <div className="min-h-screen">
        <Breadcrumb
          items={[
            { label: "Services", href: "/services" },
            { label: "Pet Hair Removal San Antonio", href: "/services/pet-hair-removal" },
          ]}
        />

        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
                  Professional Pet Hair Removal in San Antonio
                </h1>
                <p className="text-xl text-muted-foreground mb-6 text-pretty">
                  Serving Stone Oak, Alamo Heights, and all San Antonio neighborhoods with expert pet hair removal
                  services. We specialize in deep cleaning vehicles with stubborn pet hair and dander.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-primary fill-primary" />
                    <span className="font-semibold">5.0 Rating (28 Reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>IDA Certified</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" className="gap-2">
                    <Link href="/booking?service=pet-hair-removal">
                      <Phone className="h-5 w-5" />
                      Book Now
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href="tel:+17262071007">(726) 207-1007</a>
                  </Button>
                </div>
              </div>
              <div className="relative h-[400px] lg:h-[500px]">
                <Image
                  src="/clean-car-interior-no-pet-hair-professional-detai.jpg"
                  alt="Professional pet hair removal service San Antonio showing clean car interior"
                  fill
                  className="object-cover rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* What is Pet Hair Removal */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">What is Professional Pet Hair Removal?</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Pet hair removal is a specialized detailing service that uses professional-grade tools and techniques to
                extract deeply embedded pet hair, dander, and allergens from your vehicle's interior surfaces. Unlike
                regular vacuuming, our process addresses stubborn pet hair in carpet fibers, upholstery, and
                hard-to-reach areas.
              </p>
              <p className="text-lg text-muted-foreground">
                At One Detail At A Time, we serve San Antonio pet owners with comprehensive cleaning that removes not
                just visible hair, but also microscopic dander and odors that regular cleaning misses.
              </p>
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Pet Hair Removal Process</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Initial Assessment",
                  description: "Identify problem areas and hair concentration levels throughout the vehicle",
                },
                {
                  step: "02",
                  title: "Pre-Treatment",
                  description: "Apply specialized solutions to loosen embedded hair and dander from fibers",
                },
                {
                  step: "03",
                  title: "Deep Extraction",
                  description: "Use professional pet hair tools, rubber brushes, and high-powered vacuums",
                },
                {
                  step: "04",
                  title: "Final Detailing",
                  description: "Steam clean surfaces and apply pet-safe protectants to prevent future buildup",
                },
              ].map((item) => (
                <Card key={item.step} className="p-6">
                  <div className="text-4xl font-bold text-primary/20 mb-4">{item.step}</div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Benefits of Professional Pet Hair Removal</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  title: "Allergen Reduction",
                  description: "Remove pet dander and allergens that cause respiratory issues for sensitive passengers",
                },
                {
                  title: "Odor Elimination",
                  description: "Deep cleaning removes pet odors trapped in fabrics and ventilation systems",
                },
                {
                  title: "Improved Air Quality",
                  description: "Cleaner interior means better air circulation and fresher breathing environment",
                },
                {
                  title: "Enhanced Appearance",
                  description: "Professional removal restores interior appearance and vehicle value",
                },
                {
                  title: "Time Savings",
                  description: "Professional tools remove hair in hours versus days of DIY attempts",
                },
                {
                  title: "Long-Lasting Results",
                  description: "Our protective treatments help prevent future hair accumulation",
                },
              ].map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Serving San Antonio Pet Owners</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We provide professional pet hair removal services throughout San Antonio, including Stone Oak, Alamo
                Heights, Medical Center, North Side, and all surrounding neighborhoods. Mobile service available within
                25 miles of our location.
              </p>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>11692 Bricken Circle, San Antonio, TX 78233</span>
              </div>
            </div>
          </div>
        </section>

        {/* Related Topics */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">Learn More About Pet Hair Removal</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {clusterTopics.map((topic) => (
                <Link key={topic.href} href={topic.href}>
                  <Card className="p-6 hover:border-primary transition-colors h-full">
                    <h3 className="font-semibold mb-2">{topic.title}</h3>
                    <p className="text-sm text-primary">Learn more →</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </div>
    </>
  )
}
