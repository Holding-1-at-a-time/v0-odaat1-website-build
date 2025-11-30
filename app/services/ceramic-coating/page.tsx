import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, ArrowRight, Shield, Droplet, Sun } from "lucide-react"

export const metadata: Metadata = {
  title: "Ceramic Coating San Antonio | Professional Paint Protection",
  description:
    "Professional ceramic coating services in San Antonio, TX. Long-lasting paint protection with hydrophobic properties. IDA certified experts. Serving Stone Oak, Alamo Heights, and all San Antonio areas.",
  keywords: [
    "ceramic coating san antonio",
    "paint protection san antonio",
    "ceramic coating stone oak",
    "car ceramic coating near me",
    "professional ceramic coating texas",
  ],
}

export default function CeramicCoatingPage() {
  const clusterTopics = [
    {
      title: "What is Ceramic Coating?",
      slug: "what-is-ceramic-coating",
      description: "Understanding ceramic coating technology and benefits",
    },
    {
      title: "Ceramic Coating vs Wax",
      slug: "ceramic-vs-wax",
      description: "Compare ceramic coating to traditional wax protection",
    },
    {
      title: "Ceramic Coating Longevity",
      slug: "longevity",
      description: "How long does ceramic coating last?",
    },
    {
      title: "Ceramic Coating Cost Analysis",
      slug: "cost-analysis",
      description: "Investment value and long-term savings",
    },
    {
      title: "Application Process",
      slug: "application-process",
      description: "Professional ceramic coating installation steps",
    },
    {
      title: "Ceramic Coating Maintenance",
      slug: "maintenance",
      description: "How to maintain your ceramic coating",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Ceramic Coating" }]} />
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">Ceramic Coating San Antonio</h1>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                Protect your vehicle's paint with professional ceramic coating from One Detail At A Time. Advanced
                nano-ceramic technology provides years of protection against the harsh San Antonio sun, environmental
                contaminants, and daily wear.
              </p>
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 px-4 py-2">
                  <span className="text-lg font-semibold text-primary">Starting at $600</span>
                </div>
                <div className="text-sm text-muted-foreground">5+ Year Protection</div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/services/ceramic-coating/booking">Book Ceramic Coating</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:7262071007">Call (726) 207-1007</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src="/luxury-car-ceramic-coating-shine-professional-deta.jpg"
                  alt="Professional ceramic coating application in San Antonio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-3xl font-bold">Why Ceramic Coating?</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Superior Protection</h3>
                <p className="text-sm text-muted-foreground">
                  Creates a permanent bond with your paint, protecting against UV rays, oxidation, chemicals, and
                  environmental contaminants.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Droplet className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Hydrophobic Properties</h3>
                <p className="text-sm text-muted-foreground">
                  Water beads and rolls off effortlessly, making your vehicle easier to clean and maintain between
                  washes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Sun className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Long-Lasting Shine</h3>
                <p className="text-sm text-muted-foreground">
                  Maintains a deep, glossy finish for years, enhancing your vehicle's appearance and resale value.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold">Professional Ceramic Coating Process</h2>
          <div className="mx-auto max-w-3xl">
            <Card>
              <CardContent className="pt-6">
                <ul className="space-y-4">
                  {[
                    {
                      title: "Paint Correction",
                      description: "Multi-stage paint correction to remove swirls, scratches, and imperfections",
                    },
                    {
                      title: "Deep Decontamination",
                      description: "Chemical and clay bar treatment to remove all contaminants",
                    },
                    {
                      title: "Surface Preparation",
                      description: "Panel wipe and prep to ensure perfect adhesion",
                    },
                    {
                      title: "Ceramic Application",
                      description: "Professional-grade ceramic coating applied in multiple layers",
                    },
                    {
                      title: "Curing Process",
                      description: "Proper curing time in controlled environment for optimal bonding",
                    },
                    {
                      title: "Final Inspection",
                      description: "Thorough quality check and customer walkthrough",
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary" />
                      <div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Professional Ceramic Coating */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold text-center">Why Professional Application Matters</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Ceramic coating application requires expertise, precision, and proper preparation. DIY ceramic coating
                products can't match the quality and durability of professional-grade coatings applied by certified
                technicians.
              </p>
              <p>
                At One Detail At A Time, we use only premium ceramic coating products that provide superior protection
                and longevity. Our IDA-certified technicians have the training and experience to ensure perfect
                application, from thorough paint correction to precise coating installation.
              </p>
              <p>
                San Antonio's intense UV radiation and high temperatures make professional ceramic coating especially
                valuable. Our coatings provide exceptional heat resistance and UV protection, preserving your vehicle's
                finish in our challenging climate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Topics */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="mb-4 text-3xl font-bold">Learn More About Ceramic Coating</h2>
            <p className="text-lg text-muted-foreground">
              Explore our comprehensive guides to ceramic coating technology and maintenance.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {clusterTopics.map((topic) => (
              <Link key={topic.slug} href={`/services/ceramic-coating/${topic.slug}`} className="group">
                <Card className="h-full transition-all hover:border-primary">
                  <CardContent className="pt-6">
                    <h3 className="mb-2 text-lg font-semibold group-hover:text-primary">{topic.title}</h3>
                    <p className="mb-3 text-sm text-muted-foreground">{topic.description}</p>
                    <div className="flex items-center text-sm text-primary">
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Protect Your Vehicle with Ceramic Coating"
        description="Invest in long-lasting protection for your vehicle. Our professional ceramic coating services in San Antonio provide years of superior protection and stunning appearance."
      />

      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Ceramic Coating",
            provider: {
              "@type": "AutoRepair",
              name: "One Detail At A Time LLC",
              address: {
                "@type": "PostalAddress",
                streetAddress: "11692 Bricken Circle",
                addressLocality: "San Antonio",
                addressRegion: "TX",
                postalCode: "78233",
              },
              telephone: "(726) 207-1007",
            },
            areaServed: [
              { "@type": "City", name: "San Antonio" },
              { "@type": "Place", name: "Stone Oak, San Antonio" },
              { "@type": "Place", name: "Alamo Heights, San Antonio" },
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Ceramic Coating Services",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Professional Ceramic Coating",
                  },
                  price: "600",
                  priceCurrency: "USD",
                },
              ],
            },
          }),
        }}
      />
    </div>
  )
}
