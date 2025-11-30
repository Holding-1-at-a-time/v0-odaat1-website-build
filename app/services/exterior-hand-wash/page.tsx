import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Exterior Hand Wash & Sealant San Antonio | Premium Car Wash Service",
  description:
    "Premium exterior hand wash and sealant service in San Antonio, TX. Touchless hand washing with protective sealant. IDA certified. Serving Stone Oak, Alamo Heights, and all San Antonio areas.",
  keywords: [
    "hand wash san antonio",
    "car wash stone oak",
    "sealant protection san antonio",
    "premium car wash near me",
    "hand wash detail alamo heights",
  ],
}

export default function ExteriorHandWashPage() {
  const clusterTopics = [
    {
      title: "Hand Wash vs Automatic",
      slug: "hand-wash-vs-automatic",
      description: "Why hand washing is superior for your vehicle",
    },
    {
      title: "Sealant Benefits",
      slug: "sealant-benefits",
      description: "How sealant protects your vehicle's paint",
    },
    {
      title: "Wash Frequency Guide",
      slug: "wash-frequency",
      description: "How often should you wash your vehicle?",
    },
    {
      title: "Seasonal Washing Tips",
      slug: "seasonal-washing",
      description: "Adapt your wash routine to San Antonio seasons",
    },
    {
      title: "Water Spot Prevention",
      slug: "water-spot-prevention",
      description: "Preventing and removing water spots",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Exterior Hand Wash & Sealant" }]} />
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">
                Exterior Hand Wash & Sealant San Antonio
              </h1>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                Premium hand wash service with protective sealant application. Gentle, thorough cleaning that protects
                your vehicle's finish while removing dirt, grime, and contaminants. Serving all San Antonio areas.
              </p>
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 px-4 py-2">
                  <span className="text-lg font-semibold text-primary">Starting at $75</span>
                </div>
                <div className="text-sm text-muted-foreground">Includes Protective Sealant</div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/services/exterior-hand-wash/booking">Book Hand Wash Service</Link>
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
                  alt="Professional exterior hand wash service in San Antonio"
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
          <h2 className="mb-8 text-3xl font-bold">Premium Hand Wash Service Includes</h2>
          <div className="mx-auto max-w-3xl">
            <Card>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {[
                    "Pre-rinse to remove loose debris and prevent scratching",
                    "pH-balanced foam pre-wash for safe dirt breakdown",
                    "Hand washing with premium microfiber wash mitts",
                    "Two-bucket method to prevent cross-contamination",
                    "Wheel and tire cleaning with dedicated products",
                    "Door jambs and gas cap area cleaning",
                    "Thorough rinse with spot-free water",
                    "Premium sealant application for lasting protection",
                    "Hand drying with ultra-soft microfiber towels",
                    "Tire dressing for a finished appearance",
                    "Exterior glass cleaning for crystal clarity",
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

      {/* Why Hand Wash */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold text-center">Why Choose Professional Hand Washing?</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Automatic car washes are convenient, but they can cause microscopic scratches and swirl marks that
                accumulate over time, dulling your vehicle's finish. Professional hand washing eliminates this risk by
                using proper techniques and premium products designed to protect your paint.
              </p>
              <p>
                Our two-bucket hand wash method and high-quality microfiber materials ensure your vehicle is cleaned
                safely and thoroughly. We pay attention to areas automatic washes miss—wheel wells, door jambs, and
                intricate body lines all receive proper care.
              </p>
              <p>
                The protective sealant we apply after washing creates a barrier against San Antonio's harsh UV rays,
                road salt, bird droppings, and environmental contaminants. This protection extends the time between
                washes and keeps your vehicle looking its best.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Topics */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="mb-4 text-3xl font-bold">Learn More About Hand Washing</h2>
            <p className="text-lg text-muted-foreground">
              Explore our guides to proper vehicle washing and maintenance.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {clusterTopics.map((topic) => (
              <Link key={topic.slug} href={`/services/exterior-hand-wash/${topic.slug}`} className="group">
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
        title="Keep Your Vehicle Clean & Protected"
        description="Experience the difference of professional hand washing. Our gentle yet thorough approach keeps your vehicle looking its best while protecting your investment."
      />

      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Exterior Hand Wash & Sealant",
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
          }),
        }}
      />
    </div>
  )
}
