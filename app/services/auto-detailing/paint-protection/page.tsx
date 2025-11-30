import type { Metadata } from "next"
import Link from "next/link"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Shield, Droplet, Sun } from "lucide-react"

export const metadata: Metadata = {
  title: "Best Paint Protection Methods for Auto Detailing San Antonio",
  description:
    "Learn about the best paint protection methods: ceramic coating, paint sealant, and wax. Expert guidance from One Detail At A Time LLC in San Antonio, TX.",
  keywords: [
    "paint protection san antonio",
    "ceramic coating vs wax",
    "paint sealant stone oak",
    "best paint protection methods",
  ],
}

export default function PaintProtectionPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: "Services", href: "/services" },
              { label: "Auto Detailing", href: "/services/auto-detailing" },
              { label: "Paint Protection Methods" },
            ]}
          />
          <Link
            href="/services/auto-detailing"
            className="mb-6 inline-flex items-center text-sm text-primary hover:underline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Auto Detailing
          </Link>
          <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">
            Best Paint Protection Methods San Antonio
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Understanding your options for protecting your vehicle's paint in San Antonio's harsh climate.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Protecting your vehicle's paint is essential in San Antonio's climate. With intense UV radiation, high
              temperatures, and environmental contaminants, your vehicle's finish faces constant attack. Choosing the
              right paint protection method can mean the difference between a showroom shine and premature fading and
              oxidation.
            </p>

            <h2 className="pt-6 text-2xl font-bold text-foreground">Paint Protection Options</h2>

            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Ceramic Coating</h3>
                  <p className="mb-2 text-sm">
                    <strong>Duration:</strong> 5+ years
                  </p>
                  <p className="mb-2 text-sm">
                    <strong>Cost:</strong> $600-1200
                  </p>
                  <p className="text-sm">
                    The most durable protection available. Creates a permanent bond with paint, providing superior UV
                    protection and hydrophobic properties.
                  </p>
                  <Link
                    href="/services/ceramic-coating"
                    className="mt-4 inline-block text-sm text-primary hover:underline"
                  >
                    Learn More About Ceramic Coating →
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Droplet className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Paint Sealant</h3>
                  <p className="mb-2 text-sm">
                    <strong>Duration:</strong> 4-6 months
                  </p>
                  <p className="mb-2 text-sm">
                    <strong>Cost:</strong> $150-300
                  </p>
                  <p className="text-sm">
                    Synthetic polymer protection offering excellent durability and shine. Good UV protection and easier
                    maintenance than traditional wax.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Sun className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">Carnauba Wax</h3>
                  <p className="mb-2 text-sm">
                    <strong>Duration:</strong> 1-3 months
                  </p>
                  <p className="mb-2 text-sm">
                    <strong>Cost:</strong> $75-150
                  </p>
                  <p className="text-sm">
                    Traditional natural wax protection. Provides deep, warm shine but requires frequent reapplication,
                    especially in hot climates.
                  </p>
                </CardContent>
              </Card>
            </div>

            <h2 className="pt-6 text-2xl font-bold text-foreground">Which Protection is Right for You?</h2>

            <p>
              Your choice depends on budget, desired longevity, and maintenance commitment. In San Antonio's harsh
              climate, we typically recommend ceramic coating for maximum protection, especially for newer vehicles or
              those you plan to keep long-term.
            </p>

            <p>
              Paint sealant offers an excellent middle ground—professional-grade protection without the investment of
              ceramic coating. It's ideal for customers who want strong protection but prefer flexibility to change or
              upgrade in the future.
            </p>

            <p>
              Traditional wax is best for show cars or enthusiasts who enjoy the ritual of frequent detailing. While it
              requires more maintenance, quality carnauba wax provides an unmatched depth of shine.
            </p>

            <h2 className="pt-6 text-2xl font-bold text-foreground">San Antonio Climate Considerations</h2>

            <p>
              San Antonio's intense UV radiation and high temperatures accelerate paint degradation. Without proper
              protection, clear coat can oxidize within a few years, leading to dull, faded paint that's expensive to
              restore. The right paint protection acts as a sacrificial barrier, absorbing UV damage and environmental
              contamination before it reaches your paint.
            </p>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold text-foreground">Related Topics</h3>
              <div className="space-y-2">
                <Link
                  href="/services/auto-detailing/interior-vs-exterior"
                  className="block text-primary hover:underline"
                >
                  Interior vs Exterior Detailing →
                </Link>
                <Link href="/services/auto-detailing/benefits" className="block text-primary hover:underline">
                  Benefits of Professional Detailing →
                </Link>
                <Link href="/services/auto-detailing/seasonal-care" className="block text-primary hover:underline">
                  Seasonal Car Care Tips →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Protect Your Vehicle's Paint"
        description="Get expert advice on the best paint protection for your vehicle. Contact us today for a consultation."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Best Paint Protection Methods for Auto Detailing San Antonio",
            author: {
              "@type": "Organization",
              name: "One Detail At A Time LLC",
            },
            publisher: {
              "@type": "Organization",
              name: "One Detail At A Time LLC",
            },
            datePublished: "2024-01-01",
            description: "Learn about the best paint protection methods: ceramic coating, paint sealant, and wax.",
          }),
        }}
      />
    </div>
  )
}
