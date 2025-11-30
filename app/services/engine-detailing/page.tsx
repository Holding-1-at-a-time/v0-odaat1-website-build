import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, ArrowRight, Shield } from "lucide-react"

export const metadata: Metadata = {
  title: "Engine Detailing San Antonio | Professional Engine Bay Cleaning",
  description:
    "Professional engine detailing and bay cleaning in San Antonio, TX. Safe degreasing, steam cleaning, and protection. IDA certified. Serving Stone Oak, Alamo Heights, and all San Antonio areas.",
  keywords: [
    "engine detailing san antonio",
    "engine bay cleaning san antonio",
    "engine degreasing stone oak",
    "engine steam cleaning near me",
    "professional engine detail texas",
  ],
}

export default function EngineDetailingPage() {
  const clusterTopics = [
    {
      title: "Engine Cleaning Benefits",
      slug: "engine-cleaning-benefits",
      description: "Why regular engine detailing matters",
    },
    {
      title: "Degreasing Process",
      slug: "degreasing-process",
      description: "Safe and effective engine degreasing methods",
    },
    {
      title: "Safety Considerations",
      slug: "safety-considerations",
      description: "Protecting sensitive components during cleaning",
    },
    {
      title: "Steam Cleaning Method",
      slug: "steam-cleaning",
      description: "Professional steam cleaning for engines",
    },
    {
      title: "Maintenance Schedule",
      slug: "maintenance-schedule",
      description: "How often to detail your engine bay",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Engine Detailing" }]} />
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">Engine Detailing San Antonio</h1>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                Professional engine bay cleaning and detailing from One Detail At A Time. Safe degreasing, steam
                cleaning, and protection for your engine compartment. Serving all San Antonio areas with meticulous
                care.
              </p>
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 px-4 py-2">
                  <span className="text-lg font-semibold text-primary">Starting at $100</span>
                </div>
                <div className="text-sm text-muted-foreground">Complete Engine Bay Service</div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/services/engine-detailing/booking">Book Engine Detailing</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:7262071007">Call (726) 207-1007</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src="/clean-engine-bay-detailed-professional.jpg"
                  alt="Professional engine detailing service in San Antonio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Engine Detailing */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center">
            <h2 className="mb-4 text-3xl font-bold">Why Professional Engine Detailing?</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Prevent Damage</h3>
                <p className="text-sm text-muted-foreground">
                  Remove corrosive substances, oil, and grime that can damage components and cause premature wear.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Easier Maintenance</h3>
                <p className="text-sm text-muted-foreground">
                  A clean engine bay makes it easier to spot leaks, worn parts, and potential problems before they
                  become serious.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <ArrowRight className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Better Resale Value</h3>
                <p className="text-sm text-muted-foreground">
                  A detailed engine bay demonstrates proper maintenance and care, increasing buyer confidence and resale
                  value.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold">Professional Engine Detailing Service</h2>
          <div className="mx-auto max-w-3xl">
            <Card>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {[
                    "Pre-cleaning assessment and electrical protection",
                    "Application of professional degreaser to all surfaces",
                    "Gentle agitation to break down oil and grime buildup",
                    "Steam cleaning for safe, thorough cleaning",
                    "Detailed cleaning of all visible components",
                    "Battery terminal cleaning and protection",
                    "Engine cover and plastic trim restoration",
                    "Hose and belt inspection and cleaning",
                    "Protective dressing application to hoses and plastics",
                    "Final inspection and verification",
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

      {/* Safety & Expertise */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold text-center">Safe, Professional Approach</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Engine detailing requires expertise and caution. Modern engines contain sensitive electrical components,
                sensors, and computer systems that can be damaged by improper cleaning methods. Our IDA-certified
                technicians understand these systems and take necessary precautions.
              </p>
              <p>
                We use professional steam cleaning equipment that provides deep cleaning power without the risks
                associated with high-pressure washing. Steam effectively breaks down grease and grime while minimizing
                water intrusion into sensitive areas.
              </p>
              <p>
                All electrical connections, air intakes, and sensitive components are properly protected before cleaning
                begins. We use only engine-safe degreasers and cleaners that won't damage rubber, plastic, or painted
                surfaces in your engine bay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Topics */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="mb-4 text-3xl font-bold">Learn More About Engine Detailing</h2>
            <p className="text-lg text-muted-foreground">Explore our guides to engine bay care and maintenance.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {clusterTopics.map((topic) => (
              <Link key={topic.slug} href={`/services/engine-detailing/${topic.slug}`} className="group">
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
        title="Professional Engine Bay Cleaning"
        description="Trust our IDA-certified technicians with your engine detailing. Safe, thorough cleaning that protects your investment and keeps your engine bay looking great."
      />

      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Engine Detailing",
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
