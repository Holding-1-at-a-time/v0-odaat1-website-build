import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Interior Deep Cleansing San Antonio | Professional Car Interior Detailing",
  description:
    "Professional interior deep cleansing and detailing in San Antonio, TX. Steam cleaning, stain removal, odor elimination, leather conditioning. IDA certified. Serving Stone Oak and all San Antonio areas.",
  keywords: [
    "interior detailing san antonio",
    "car interior cleaning san antonio",
    "deep cleansing stone oak",
    "upholstery cleaning san antonio",
    "leather conditioning near me",
  ],
}

export default function InteriorDeepCleansingPage() {
  const clusterTopics = [
    {
      title: "Deep Cleaning Process",
      slug: "deep-cleaning-process",
      description: "Step-by-step interior detailing procedure",
    },
    {
      title: "Stain Removal Techniques",
      slug: "stain-removal",
      description: "Professional methods for removing tough stains",
    },
    {
      title: "Odor Elimination",
      slug: "odor-elimination",
      description: "Eliminate smoke, pet, and food odors permanently",
    },
    {
      title: "Upholstery Care",
      slug: "upholstery-care",
      description: "Fabric and upholstery cleaning and protection",
    },
    {
      title: "Leather Conditioning",
      slug: "leather-conditioning",
      description: "Professional leather care and restoration",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Interior Deep Cleansing" }]} />
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">Interior Deep Cleansing San Antonio</h1>
              <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                Restore your vehicle's interior to pristine condition with professional deep cleansing from One Detail
                At A Time. Steam cleaning, stain removal, odor elimination, and complete interior rejuvenation for all
                San Antonio areas.
              </p>
              <div className="mb-6 flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 px-4 py-2">
                  <span className="text-lg font-semibold text-primary">Starting at $120</span>
                </div>
                <div className="text-sm text-muted-foreground">Complete Interior Detailing</div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/services/interior-deep-cleansing/booking">Book Interior Detailing</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:7262071007">Call (726) 207-1007</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src="/professional-car-interior-cleaning-steam-detailing.jpg"
                  alt="Professional interior deep cleansing service in San Antonio"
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
          <h2 className="mb-8 text-3xl font-bold">Complete Interior Deep Cleansing Service</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardContent className="pt-6">
                <h3 className="mb-4 text-xl font-semibold">Cleaning Services:</h3>
                <ul className="space-y-3">
                  {[
                    "Professional steam cleaning of all surfaces",
                    "Deep vacuuming including hard-to-reach areas",
                    "Carpet and floor mat shampooing",
                    "Upholstery extraction cleaning",
                    "Leather cleaning and conditioning",
                    "Dashboard and console deep cleaning",
                    "Door panel and trim restoration",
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
                <h3 className="mb-4 text-xl font-semibold">Additional Treatments:</h3>
                <ul className="space-y-3">
                  {[
                    "Stain removal from seats and carpets",
                    "Odor elimination and sanitization",
                    "Air vent cleaning and deodorization",
                    "Interior glass streak-free cleaning",
                    "Seat belt cleaning and treatment",
                    "Trunk/cargo area detailing",
                    "UV protectant application",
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

      {/* Why Professional Interior Detailing */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold text-center">Why Professional Interior Deep Cleansing?</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Your vehicle's interior endures constant use—spills, dirt, bacteria, allergens, and everyday wear.
                Regular vacuuming isn't enough to maintain a truly clean and healthy interior environment. Professional
                deep cleansing uses commercial-grade equipment and techniques that consumer products can't match.
              </p>
              <p>
                Our steam cleaning process penetrates deep into upholstery and carpets, killing bacteria and extracting
                embedded dirt that regular cleaning misses. In San Antonio's climate, where dust and allergens are
                common, professional interior detailing is essential for maintaining air quality and preventing
                long-term damage to interior surfaces.
              </p>
              <p>
                Beyond cleanliness, professional interior detailing preserves your investment. Proper cleaning and
                conditioning of leather prevents cracking, fabric protection extends upholstery life, and regular
                maintenance maintains your vehicle's resale value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Topics */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="mb-4 text-3xl font-bold">Learn More About Interior Detailing</h2>
            <p className="text-lg text-muted-foreground">
              Explore our guides to professional interior cleaning and care.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {clusterTopics.map((topic) => (
              <Link key={topic.slug} href={`/services/interior-deep-cleansing/${topic.slug}`} className="group">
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
        title="Experience a Spotless Interior"
        description="Transform your vehicle's interior with professional deep cleansing. Our IDA-certified technicians in San Antonio deliver exceptional results using advanced steam cleaning and extraction techniques."
      />

      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Interior Deep Cleansing",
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
