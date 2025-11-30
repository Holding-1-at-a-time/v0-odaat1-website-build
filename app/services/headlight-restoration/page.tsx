import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, ArrowRight, Lightbulb } from "lucide-react"

export const metadata: Metadata = {
  title: "Headlight Restoration San Antonio | Fix Cloudy Headlights",
  description:
    "Professional headlight restoration service in San Antonio, TX. Restore clarity and brightness to oxidized, yellowed headlights. Improve visibility and safety. IDA certified. Serving all San Antonio areas.",
  keywords: [
    "headlight restoration san antonio",
    "cloudy headlight repair san antonio",
    "headlight cleaning stone oak",
    "yellow headlight fix near me",
    "headlight oxidation removal texas",
  ],
}

export default function HeadlightRestorationPage() {
  const clusterTopics = [
    {
      title: "Oxidation Causes",
      slug: "oxidation-causes",
      description: "Why headlights become cloudy and yellowed",
    },
    {
      title: "Restoration Process",
      slug: "restoration-process",
      description: "Professional headlight restoration steps",
    },
    {
      title: "UV Protection Coating",
      slug: "uv-protection",
      description: "Protecting restored headlights from future damage",
    },
    {
      title: "Safety Benefits",
      slug: "safety-benefits",
      description: "How clear headlights improve driving safety",
    },
    {
      title: "DIY vs Professional",
      slug: "diy-vs-professional",
      description: "Why professional restoration lasts longer",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Headlight Restoration" }]} />
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">Headlight Restoration San Antonio</h1>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                Restore clarity and brightness to your cloudy, yellowed headlights with professional restoration from
                One Detail At A Time. Improve visibility, safety, and appearance. Serving Stone Oak, Alamo Heights, and
                all San Antonio areas.
              </p>
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 px-4 py-2">
                  <span className="text-lg font-semibold text-primary">Starting at $80</span>
                </div>
                <div className="text-sm text-muted-foreground">Both Headlights Included</div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/services/headlight-restoration/booking">Book Restoration Service</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:7262071007">Call (726) 207-1007</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src="/headlight-restoration-before-after-clear-bright.jpg"
                  alt="Professional headlight restoration service in San Antonio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Restoration is Important */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center">
            <h2 className="mb-4 text-3xl font-bold">Why Headlight Restoration Matters</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Improved Visibility</h3>
                <p className="text-sm text-muted-foreground">
                  Cloudy headlights can reduce light output by up to 80%, significantly impacting nighttime visibility
                  and safety.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Pass Inspections</h3>
                <p className="text-sm text-muted-foreground">
                  Heavily oxidized headlights may fail vehicle safety inspections. Restoration ensures compliance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <ArrowRight className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Save Money</h3>
                <p className="text-sm text-muted-foreground">
                  Restoration costs a fraction of new headlight assemblies, saving hundreds of dollars.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Restoration Process */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold">Professional Restoration Process</h2>
          <div className="mx-auto max-w-3xl">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {[
                    {
                      step: "1",
                      title: "Assessment & Preparation",
                      description: "Inspect headlights for damage and mask surrounding areas to protect paint",
                    },
                    {
                      step: "2",
                      title: "Heavy Oxidation Removal",
                      description: "Remove yellow oxidation and surface damage with professional-grade compounds",
                    },
                    {
                      step: "3",
                      title: "Multi-Stage Sanding",
                      description: "Progressive wet sanding to remove scratches and restore clarity",
                    },
                    {
                      step: "4",
                      title: "Polishing & Refinement",
                      description: "Machine polishing to achieve crystal-clear transparency",
                    },
                    {
                      step: "5",
                      title: "UV Protection Coating",
                      description: "Apply professional UV-resistant clear coat to prevent future oxidation",
                    },
                    {
                      step: "6",
                      title: "Final Buffing",
                      description: "Hand buff to showroom finish and verify light output",
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                        {item.step}
                      </div>
                      <div>
                        <h3 className="mb-1 font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Professional Restoration */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold text-center">Why Choose Professional Headlight Restoration?</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                DIY headlight restoration kits provide temporary results but often fail within months. Without proper UV
                protection, headlights quickly return to their oxidized state, wasting time and money.
              </p>
              <p>
                Professional restoration uses commercial-grade products and a multi-stage process that DIY kits can't
                replicate. Our UV-resistant clear coat provides long-lasting protection against San Antonio's intense
                sun, ensuring results that last years, not months.
              </p>
              <p>
                Beyond appearance, professional restoration significantly improves safety. Restored headlights provide
                up to 80% better illumination, dramatically improving visibility for night driving and adverse weather
                conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Topics */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="mb-4 text-3xl font-bold">Learn More About Headlight Restoration</h2>
            <p className="text-lg text-muted-foreground">Explore our guides to headlight care and restoration.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {clusterTopics.map((topic) => (
              <Link key={topic.slug} href={`/services/headlight-restoration/${topic.slug}`} className="group">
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
        title="Restore Your Headlights Today"
        description="Improve visibility, safety, and appearance with professional headlight restoration. Serving all San Antonio areas with results that last."
      />

      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Headlight Restoration",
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
