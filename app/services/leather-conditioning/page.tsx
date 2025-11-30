import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Breadcrumb } from "@/components/breadcrumb"
import { CTASection } from "@/components/cta-section"
import { JsonLdSchema } from "@/components/json-ld-schema"
import { CheckCircle, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Leather Conditioning San Antonio | Professional Leather Care & Restoration",
  description:
    "Expert leather conditioning and restoration in San Antonio. Protect, restore, and maintain leather seats and surfaces. Serving Stone Oak, Alamo Heights, and all San Antonio areas. Starting at $100.",
  alternates: {
    canonical: "https://odaat1.com/services/leather-conditioning",
  },
}

export default function LeatherConditioningPage() {
  const clusterTopics = [
    { title: "Leather vs Vinyl Care", href: "/services/leather-conditioning/leather-vs-vinyl" },
    { title: "Crack Repair", href: "/services/leather-conditioning/crack-repair" },
    { title: "Color Restoration", href: "/services/leather-conditioning/color-restoration" },
    { title: "Maintenance Schedule", href: "/services/leather-conditioning/maintenance" },
    { title: "Protection Products", href: "/services/leather-conditioning/protection" },
    { title: "Book Service", href: "/booking" },
  ]

  return (
    <>
      <JsonLdSchema
        type="service"
        data={{
          serviceName: "Leather Conditioning San Antonio",
          description: "Professional leather conditioning and restoration service in San Antonio, TX",
          price: "100",
        }}
      />

      <div className="flex flex-col">
        <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Leather Conditioning" }]} />
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">
                  Leather Conditioning <span className="text-primary">San Antonio</span>
                </h1>
                <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                  Professional leather conditioning and restoration services in San Antonio. We clean, protect, and
                  restore leather seats and surfaces to maintain their luxurious look and feel for years to come.
                </p>
                <div className="mb-6 flex flex-wrap gap-4">
                  <div className="rounded-lg border border-border bg-card px-4 py-2">
                    <div className="text-2xl font-bold text-primary">$100+</div>
                    <div className="text-sm text-muted-foreground">Starting Price</div>
                  </div>
                  <div className="rounded-lg border border-border bg-card px-4 py-2">
                    <div className="text-2xl font-bold text-primary">1-2</div>
                    <div className="text-sm text-muted-foreground">Hours</div>
                  </div>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button size="lg" asChild>
                    <Link href="/booking">Book Now</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href={`tel:7262071007`}>Call (726) 207-1007</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/luxury-car-leather-seats-conditioning-professional.jpg"
                  alt="Professional leather conditioning service in San Antonio - luxury car leather seats"
                  className="rounded-2xl border border-border object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-3xl font-bold">Our Leather Conditioning Process</h2>
              <div className="space-y-6 text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  One Detail At A Time provides expert leather conditioning services throughout San Antonio, including
                  Stone Oak, Alamo Heights, Medical Center, and all surrounding areas. Our IDA-certified technicians
                  understand the unique needs of automotive leather and use premium products to maintain its beauty.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-lg border border-border bg-card p-6">
                    <h3 className="mb-3 text-xl font-semibold text-foreground">Cleaning & Preparation</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>pH-balanced leather cleaning</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Deep pore extraction of dirt and oils</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Stain treatment for discoloration</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-border bg-card p-6">
                    <h3 className="mb-3 text-xl font-semibold text-foreground">Conditioning & Protection</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Premium leather conditioner application</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>UV protection to prevent fading</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Moisture barrier for crack prevention</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <h3 className="mb-4 mt-8 text-2xl font-bold text-foreground">
                  Benefits of Regular Leather Conditioning
                </h3>
                <p className="leading-relaxed">
                  Regular leather conditioning prevents cracking, fading, and premature aging. San Antonio's hot Texas
                  sun and temperature fluctuations are particularly harsh on leather interiors. Our conditioning service
                  restores moisture, maintains suppleness, and creates a protective barrier against UV damage and daily
                  wear. Properly maintained leather can last the lifetime of your vehicle while retaining its luxurious
                  appearance.
                </p>

                <h3 className="mb-4 mt-8 text-2xl font-bold text-foreground">San Antonio Service Areas</h3>
                <p className="leading-relaxed">
                  We provide leather conditioning services throughout San Antonio, TX, including Stone Oak, Alamo
                  Heights, Medical Center, Northwest Side, Northeast Side, North Side, Downtown, and all surrounding
                  neighborhoods within a 25-mile radius.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-card py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-3xl font-bold">Learn More About Leather Care</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {clusterTopics.map((topic) => (
                  <Link
                    key={topic.href}
                    href={topic.href}
                    className="group flex items-center justify-between rounded-lg border border-border bg-background p-4 transition-colors hover:border-primary hover:bg-card"
                  >
                    <span className="font-medium">{topic.title}</span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </div>
    </>
  )
}
