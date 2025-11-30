import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Paint Correction San Antonio | Remove Swirls & Scratches",
  description:
    "Professional paint correction services in San Antonio, TX. Remove swirls, scratches, and oxidation. Multi-stage correction process. IDA certified experts serving Stone Oak and all San Antonio areas.",
  keywords: [
    "paint correction san antonio",
    "scratch removal san antonio",
    "swirl removal stone oak",
    "paint restoration san antonio",
    "car paint correction near me",
  ],
}

export default function PaintCorrectionPage() {
  const clusterTopics = [
    {
      title: "Swirl Removal",
      slug: "swirl-removal",
      description: "Eliminate swirl marks and restore paint clarity",
    },
    {
      title: "Scratch Repair",
      slug: "scratch-repair",
      description: "Professional scratch removal and paint restoration",
    },
    {
      title: "Oxidation Removal",
      slug: "oxidation-removal",
      description: "Restore faded and oxidized paint to original luster",
    },
    {
      title: "Multi-Stage Correction",
      slug: "multi-stage-correction",
      description: "Comprehensive paint correction process explained",
    },
    {
      title: "Before & After Gallery",
      slug: "before-after-gallery",
      description: "See real results from our paint correction services",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Paint Correction" }]} />
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">Paint Correction San Antonio</h1>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                Restore your vehicle's paint to showroom condition with professional paint correction from One Detail At
                A Time. Remove swirls, scratches, oxidation, and years of damage with our multi-stage correction
                process.
              </p>
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 px-4 py-2">
                  <span className="text-lg font-semibold text-primary">Starting at $350</span>
                </div>
                <div className="text-sm text-muted-foreground">IDA Certified Technicians</div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/services/paint-correction/booking">Book Paint Correction</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:7262071007">Call (726) 207-1007</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src="/car-paint-correction-before-after-swirl-removal.jpg"
                  alt="Professional paint correction service in San Antonio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Paint Correction Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold">Professional Paint Correction Process</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                  1
                </div>
                <h3 className="mb-2 text-xl font-semibold">Paint Assessment</h3>
                <p className="text-sm text-muted-foreground">
                  Comprehensive inspection using specialized lighting to identify all paint imperfections, measure paint
                  thickness, and determine the appropriate correction level.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                  2
                </div>
                <h3 className="mb-2 text-xl font-semibold">Decontamination</h3>
                <p className="text-sm text-muted-foreground">
                  Thorough washing and clay bar treatment to remove all surface contaminants, ensuring a clean surface
                  for polishing.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                  3
                </div>
                <h3 className="mb-2 text-xl font-semibold">Compound & Polish</h3>
                <p className="text-sm text-muted-foreground">
                  Multi-stage machine polishing using professional compounds and polishes to remove defects and restore
                  clarity.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                  4
                </div>
                <h3 className="mb-2 text-xl font-semibold">Refinement</h3>
                <p className="text-sm text-muted-foreground">
                  Fine polishing to remove any haze and achieve maximum gloss and clarity on all painted surfaces.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                  5
                </div>
                <h3 className="mb-2 text-xl font-semibold">Protection</h3>
                <p className="text-sm text-muted-foreground">
                  Application of premium sealant or ceramic coating to protect the newly corrected paint and lock in the
                  results.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                  6
                </div>
                <h3 className="mb-2 text-xl font-semibold">Final Inspection</h3>
                <p className="text-sm text-muted-foreground">
                  Quality verification under multiple lighting conditions to ensure flawless results before delivery.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Common Issues Addressed */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold">Paint Issues We Correct</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardContent className="pt-6">
                <h3 className="mb-4 text-xl font-semibold">Common Paint Defects:</h3>
                <ul className="space-y-2">
                  {[
                    "Swirl marks and spider webbing",
                    "Light to moderate scratches",
                    "Oxidation and fading",
                    "Water spots and etching",
                    "Holograms from improper polishing",
                    "Orange peel texture",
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
                <h3 className="mb-4 text-xl font-semibold">Results You'll See:</h3>
                <ul className="space-y-2">
                  {[
                    "Mirror-like paint reflection",
                    "Dramatically improved gloss and depth",
                    "Removal of visible imperfections",
                    "Restored original paint color",
                    "Enhanced vehicle appearance and value",
                    "Long-lasting protection when sealed",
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

      {/* Related Topics */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="mb-4 text-3xl font-bold">Learn More About Paint Correction</h2>
            <p className="text-lg text-muted-foreground">
              Explore our detailed guides to paint correction techniques and results.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {clusterTopics.map((topic) => (
              <Link key={topic.slug} href={`/services/paint-correction/${topic.slug}`} className="group">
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
        title="Restore Your Vehicle's Paint"
        description="Transform your vehicle with professional paint correction. Our IDA-certified technicians in San Antonio use advanced techniques to remove years of damage and restore showroom brilliance."
      />

      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Paint Correction",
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
