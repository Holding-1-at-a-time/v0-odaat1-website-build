import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Phone, MapPin, Star, CheckCircle2, Calendar } from "lucide-react"
import { Breadcrumb } from "@/components/breadcrumb"
import { CTASection } from "@/components/cta-section"
import { ServiceSchema } from "@/components/json-ld-schema"

export const metadata: Metadata = {
  title: "Water Spot Removal San Antonio | Hard Water Stain Removal | One Detail At A Time",
  description:
    "Professional water spot removal in San Antonio TX. Remove hard water stains, mineral deposits, and etching from paint and glass. Serving Stone Oak, Alamo Heights. IDA certified.",
  keywords: [
    "water spot removal san antonio",
    "hard water stain removal",
    "mineral deposit removal",
    "paint etching repair",
    "glass water spot removal",
  ],
  alternates: {
    canonical: "https://odaat1.com/services/water-spot-removal",
  },
}

export default function WaterSpotRemovalPage() {
  const clusterTopics = [
    { title: "What Causes Water Spots?", href: "/services/water-spot-removal/causes" },
    { title: "Water Spot Prevention", href: "/services/water-spot-removal/prevention" },
    { title: "Paint vs Glass Water Spots", href: "/services/water-spot-removal/paint-vs-glass" },
    { title: "DIY vs Professional Removal", href: "/services/water-spot-removal/diy-vs-pro" },
    { title: "Water Spot Removal Cost", href: "/services/water-spot-removal/cost" },
    { title: "Book Water Spot Removal", href: "/booking?service=water-spot-removal" },
  ]

  return (
    <>
      <ServiceSchema serviceName="Water Spot Removal" serviceSlug="water-spot-removal" />

      <div className="min-h-screen">
        <Breadcrumb
          items={[
            { label: "Services", href: "/services" },
            { label: "Water Spot Removal San Antonio", href: "/services/water-spot-removal" },
          ]}
        />

        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Water Spot Removal San Antonio</h1>
                <p className="text-xl text-muted-foreground mb-6 text-pretty">
                  Professional hard water stain removal serving Stone Oak, Alamo Heights, and all of San Antonio. We
                  safely remove mineral deposits and etching from paint, glass, and chrome.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-primary fill-primary" />
                    <span className="font-semibold">5.0 Rating (28 Reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>IDA Certified Technicians</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" className="gap-2">
                    <Link href="/booking?service=water-spot-removal">
                      <Calendar className="h-5 w-5" />
                      Book Service
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href="tel:+17262071007">(726) 207-1007</a>
                  </Button>
                </div>
              </div>
              <div className="relative h-[400px] lg:h-[500px]">
                <Image
                  src="/car-paint-no-water-spots-perfect-shine-professio.jpg"
                  alt="Professional water spot removal San Antonio showing spotless car paint"
                  fill
                  className="object-cover rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* What Are Water Spots */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">Understanding Water Spots & Mineral Deposits</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Water spots are mineral deposits left behind when water evaporates from your vehicle's surface. San
                Antonio's hard water contains high levels of calcium, magnesium, and other minerals that can etch into
                paint and glass if not removed promptly.
              </p>
              <p className="text-lg text-muted-foreground">
                Our professional water spot removal service uses specialized compounds and techniques to safely remove
                these deposits without damaging your vehicle's finish.
              </p>
            </div>
          </div>
        </section>

        {/* Types of Water Spots */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Types of Water Spots We Remove</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  title: "Type I: Mineral Deposits",
                  description:
                    "Surface-level deposits that sit on top of clear coat. These are the easiest to remove and respond well to specialized cleaners.",
                },
                {
                  title: "Type II: Bonded Minerals",
                  description:
                    "Minerals that have bonded to the clear coat through heat and time. Require compound work to remove.",
                },
                {
                  title: "Type III: Etched Spots",
                  description:
                    "Most severe - minerals have etched into the clear coat. Requires paint correction and polishing to restore.",
                },
              ].map((type) => (
                <Card key={type.title} className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{type.title}</h3>
                  <p className="text-muted-foreground">{type.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Water Spot Removal Process</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Surface Analysis",
                  description: "Identify water spot type and severity to determine best removal method",
                },
                {
                  step: "02",
                  title: "Chemical Treatment",
                  description: "Apply pH-balanced solutions to dissolve mineral deposits safely",
                },
                {
                  step: "03",
                  title: "Mechanical Removal",
                  description: "Use clay bar, polish, or compound as needed for stubborn deposits",
                },
                {
                  step: "04",
                  title: "Protection",
                  description: "Apply sealant or ceramic coating to prevent future water spotting",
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

        {/* Why Professional Service */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Professional Water Spot Removal?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  title: "Safe for Paint",
                  description:
                    "Professional products and techniques prevent clear coat damage that DIY methods can cause",
                },
                {
                  title: "Complete Removal",
                  description: "We address all three types of water spots, including etched deposits",
                },
                {
                  title: "Time Efficient",
                  description: "Professional tools and expertise deliver faster, more thorough results",
                },
                {
                  title: "Glass Clarity",
                  description: "Restore perfect clarity to windows and windshield for improved visibility",
                },
                {
                  title: "Preventive Protection",
                  description: "Follow-up sealants and coatings prevent future water spot formation",
                },
                {
                  title: "Value Protection",
                  description: "Maintain vehicle appearance and resale value by preventing permanent damage",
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
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Water Spot Removal Throughout San Antonio</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Serving Stone Oak, Alamo Heights, Medical Center, North Side, Downtown, and all San Antonio
                neighborhoods. Our mobile service brings professional water spot removal to your location.
              </p>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>11692 Bricken Circle, San Antonio, TX 78233</span>
              </div>
            </div>
          </div>
        </section>

        {/* Related Topics */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">Learn More About Water Spot Removal</h2>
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
