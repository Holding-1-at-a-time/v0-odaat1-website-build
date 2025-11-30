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
  title: "Chrome Polishing San Antonio | Metal Restoration & Detailing | One Detail At A Time",
  description:
    "Professional chrome polishing and metal restoration in San Antonio TX. Restore shine to chrome, aluminum, and metal surfaces. Serving Stone Oak, Alamo Heights. IDA certified.",
  keywords: [
    "chrome polishing san antonio",
    "metal polishing",
    "aluminum restoration",
    "chrome restoration",
    "metal trim polishing",
  ],
  alternates: {
    canonical: "https://odaat1.com/services/chrome-polishing",
  },
}

export default function ChromePolishingPage() {
  const clusterTopics = [
    { title: "Chrome vs Aluminum Polishing", href: "/services/chrome-polishing/chrome-vs-aluminum" },
    { title: "Chrome Oxidation Removal", href: "/services/chrome-polishing/oxidation-removal" },
    { title: "Metal Polishing Techniques", href: "/services/chrome-polishing/techniques" },
    { title: "Chrome Protection & Maintenance", href: "/services/chrome-polishing/maintenance" },
    { title: "Polishing Cost Guide", href: "/services/chrome-polishing/cost-guide" },
    { title: "Book Chrome Polishing", href: "/booking?service=chrome-polishing" },
  ]

  return (
    <>
      <ServiceSchema serviceName="Chrome Polishing" serviceSlug="chrome-polishing" />

      <div className="min-h-screen">
        <Breadcrumb
          items={[
            { label: "Services", href: "/services" },
            { label: "Chrome Polishing San Antonio", href: "/services/chrome-polishing" },
          ]}
        />

        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
                  Professional Chrome Polishing San Antonio
                </h1>
                <p className="text-xl text-muted-foreground mb-6 text-pretty">
                  Expert chrome and metal polishing serving Stone Oak, Alamo Heights, and all of San Antonio. Restore
                  brilliant shine to chrome, aluminum, and metal surfaces.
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
                    <Link href="/booking?service=chrome-polishing">
                      <Phone className="h-5 w-5" />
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
                  src="/polished-chrome-car-trim-mirror-shine-profession.jpg"
                  alt="Professional chrome polishing San Antonio showing mirror-shine restored chrome"
                  fill
                  className="object-cover rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* What is Chrome Polishing */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">Professional Chrome & Metal Polishing</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Chrome polishing is a specialized detailing service that removes oxidation, tarnish, and corrosion from
                chrome, aluminum, stainless steel, and other metal surfaces on your vehicle. The process restores the
                brilliant mirror-like shine that makes chrome so attractive.
              </p>
              <p className="text-lg text-muted-foreground">
                At One Detail At A Time, we use professional metal polishes and techniques specifically designed for
                automotive applications, safely restoring shine to wheels, trim, exhaust tips, bumpers, and more
                throughout the San Antonio area.
              </p>
            </div>
          </div>
        </section>

        {/* Metal Types */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Metal Surfaces We Polish</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Chrome",
                  description: "Wheels, trim, bumpers, door handles, and decorative chrome accents",
                },
                {
                  title: "Aluminum",
                  description: "Wheels, trim pieces, fuel doors, and aluminum body panels",
                },
                {
                  title: "Stainless Steel",
                  description: "Exhaust tips, trim, badges, and stainless steel accents",
                },
                {
                  title: "Brass & Copper",
                  description: "Specialty trim, vintage vehicle accents, and custom details",
                },
              ].map((type) => (
                <Card key={type.title} className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{type.title}</h3>
                  <p className="text-muted-foreground text-sm">{type.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Chrome Polishing Process</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Surface Assessment",
                  description: "Identify metal type and level of oxidation or damage",
                },
                {
                  step: "02",
                  title: "Cleaning & Preparation",
                  description: "Remove dirt, grease, and contaminants from metal surfaces",
                },
                {
                  step: "03",
                  title: "Polishing",
                  description: "Apply metal-specific compounds with proper buffing techniques",
                },
                {
                  step: "04",
                  title: "Protection",
                  description: "Seal polished metal to prevent future oxidation and tarnishing",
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
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Benefits of Professional Chrome Polishing</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  title: "Restored Appearance",
                  description: "Bring back mirror-like shine and remove years of oxidation and tarnish",
                },
                {
                  title: "Enhanced Value",
                  description: "Well-maintained chrome significantly improves vehicle appearance and value",
                },
                {
                  title: "Corrosion Prevention",
                  description: "Remove corrosion before it causes permanent pitting and damage",
                },
                {
                  title: "Professional Results",
                  description: "Achieve brilliant shine that consumer products cannot match",
                },
                {
                  title: "Time Savings",
                  description: "Professional tools and expertise deliver faster, better results",
                },
                {
                  title: "Long-Lasting Protection",
                  description: "Protective sealants help maintain shine and prevent future tarnishing",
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
              <h2 className="text-3xl font-bold mb-6">Chrome Polishing Throughout San Antonio</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Serving Stone Oak, Alamo Heights, Medical Center, North Side, and all San Antonio neighborhoods with
                professional chrome and metal polishing services.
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
            <h2 className="text-3xl font-bold mb-8 text-center">Learn More About Chrome Polishing</h2>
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
