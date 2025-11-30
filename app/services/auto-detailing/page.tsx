import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Auto Detailing San Antonio | Professional Car Detailing Services",
  description:
    "Professional auto detailing in San Antonio, TX. Complete interior and exterior detailing services. IDA certified experts serving Stone Oak, Alamo Heights, and all San Antonio neighborhoods. Book your appointment today.",
  keywords: [
    "auto detailing san antonio",
    "car detailing san antonio",
    "professional detailing stone oak",
    "auto detailing near me",
    "car detailing alamo heights",
  ],
}

export default function AutoDetailingPage() {
  const clusterTopics = [
    {
      title: "Paint Protection Methods",
      slug: "paint-protection",
      description: "Learn about the best paint protection options for your vehicle",
    },
    {
      title: "Interior vs Exterior Detailing",
      slug: "interior-vs-exterior",
      description: "Understanding the differences and benefits of each service",
    },
    {
      title: "Benefits of Professional Detailing",
      slug: "benefits",
      description: "Why professional detailing is worth the investment",
    },
    {
      title: "Auto Detailing Pricing Guide",
      slug: "pricing-guide",
      description: "Comprehensive pricing information for detailing services",
    },
    {
      title: "DIY vs Professional Detailing",
      slug: "diy-vs-professional",
      description: "Compare home detailing to professional services",
    },
    {
      title: "Seasonal Car Care Tips",
      slug: "seasonal-care",
      description: "Protect your vehicle through San Antonio's changing seasons",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Auto Detailing" }]} />
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">Auto Detailing San Antonio</h1>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                Transform your vehicle with professional auto detailing services from One Detail At A Time. Serving San
                Antonio, Stone Oak, Alamo Heights, and surrounding areas with comprehensive interior and exterior
                detailing solutions.
              </p>
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 px-4 py-2">
                  <span className="text-lg font-semibold text-primary">Starting at $150</span>
                </div>
                <div className="text-sm text-muted-foreground">IDA Certified Professionals</div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/services/auto-detailing/booking">Book Auto Detailing</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:7262071007">Call (726) 207-1007</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src="/professional-auto-detailing-exterior-wash-san-anto.jpg"
                  alt="Professional auto detailing service in San Antonio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold">Complete Auto Detailing Services</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardContent className="pt-6">
                <h3 className="mb-4 text-xl font-semibold">Exterior Detailing Includes:</h3>
                <ul className="space-y-3">
                  {[
                    "Hand wash and dry with premium products",
                    "Clay bar treatment to remove contaminants",
                    "Paint decontamination and cleaning",
                    "Wheel and tire cleaning with dressing",
                    "Window and glass cleaning (inside and out)",
                    "Trim and plastic restoration",
                    "Protective wax or sealant application",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="mb-4 text-xl font-semibold">Interior Detailing Includes:</h3>
                <ul className="space-y-3">
                  {[
                    "Thorough vacuuming of all surfaces",
                    "Steam cleaning of carpets and upholstery",
                    "Leather conditioning and protection",
                    "Dashboard and console deep cleaning",
                    "Door panel and trim cleaning",
                    "Air vent cleaning and sanitization",
                    "Interior glass cleaning for streak-free shine",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Professional Auto Detailing */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold text-center">
              Why Choose Professional Auto Detailing in San Antonio?
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                San Antonio's climate presents unique challenges for vehicle maintenance. From intense summer heat to
                occasional winter freezes, our vehicles endure harsh conditions that accelerate wear and tear.
                Professional auto detailing isn't just about appearance—it's about protecting your investment from
                environmental damage.
              </p>
              <p>
                Our IDA-certified technicians understand the specific needs of vehicles in the San Antonio area. We use
                professional-grade products and techniques that provide superior protection against UV damage, heat
                degradation, and environmental contaminants that are common in South Texas.
              </p>
              <p>
                Regular professional detailing maintains your vehicle's resale value, prevents long-term damage, and
                ensures your car looks its best year-round. Whether you're in Stone Oak, Alamo Heights, or anywhere in
                the San Antonio metro area, we bring expertise and quality to every service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Topics */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="mb-4 text-3xl font-bold">Learn More About Auto Detailing</h2>
            <p className="text-lg text-muted-foreground">
              Explore our comprehensive guides to auto detailing services, techniques, and best practices.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {clusterTopics.map((topic) => (
              <Link key={topic.slug} href={`/services/auto-detailing/${topic.slug}`} className="group">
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

      {/* Service Areas */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Auto Detailing Services Throughout San Antonio</h2>
            <p className="mb-6 text-lg text-muted-foreground">
              We provide professional auto detailing services to the following San Antonio areas:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Stone Oak",
                "Alamo Heights",
                "Medical Center",
                "North Side",
                "Northwest Side",
                "Northeast Side",
                "Downtown",
                "Terrell Hills",
              ].map((area) => (
                <span key={area} className="rounded-full border border-border bg-background px-4 py-2 text-sm">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-3xl font-bold text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="mb-2 text-lg font-semibold">How long does auto detailing take?</h3>
                <p className="text-muted-foreground">
                  A complete auto detailing service typically takes 3-5 hours depending on the vehicle's size and
                  condition. We never rush our work—every detail matters.
                </p>
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold">How often should I get my car detailed?</h3>
                <p className="text-muted-foreground">
                  We recommend professional detailing every 3-6 months for optimal protection and appearance. In San
                  Antonio's climate, quarterly detailing provides the best protection against UV damage and
                  environmental contaminants.
                </p>
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold">Do you offer mobile auto detailing in San Antonio?</h3>
                <p className="text-muted-foreground">
                  Yes, we offer mobile detailing services throughout San Antonio, including Stone Oak, Alamo Heights,
                  and surrounding areas within a 25-mile radius. Contact us to verify service availability in your
                  neighborhood.
                </p>
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold">What's the difference between detailing and a car wash?</h3>
                <p className="text-muted-foreground">
                  Auto detailing is a comprehensive, multi-step process that deep cleans, restores, and protects every
                  surface of your vehicle. Unlike a basic car wash, detailing addresses paint imperfections, removes
                  embedded contaminants, and provides long-lasting protection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ready for Professional Auto Detailing?"
        description="Experience the One Detail At A Time difference. Our IDA-certified technicians in San Antonio are ready to transform your vehicle with meticulous care and expertise."
      />

      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Auto Detailing",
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
              name: "Auto Detailing Services",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Complete Auto Detailing",
                  },
                  price: "150",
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
