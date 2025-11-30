import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Breadcrumb } from "@/components/breadcrumb"
import { CTASection } from "@/components/cta-section"
import { JsonLdSchema } from "@/components/json-ld-schema"
import { CheckCircle, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Odor Elimination San Antonio | Professional Car Odor Removal & Sanitization",
  description:
    "Expert odor elimination and car sanitization in San Antonio. Remove smoke, pet, food, and mildew odors permanently. Serving Stone Oak, Alamo Heights, and all San Antonio areas. Starting at $90.",
  alternates: {
    canonical: "https://odaat1.com/services/odor-elimination",
  },
}

export default function OdorEliminationPage() {
  const clusterTopics = [
    { title: "Smoke Odor Removal", href: "/services/odor-elimination/smoke-removal" },
    { title: "Pet Odor Treatment", href: "/services/odor-elimination/pet-odor" },
    { title: "Mildew & Mold Removal", href: "/services/odor-elimination/mildew" },
    { title: "Ozone Treatment", href: "/services/odor-elimination/ozone-treatment" },
    { title: "Sanitization Process", href: "/services/odor-elimination/sanitization" },
    { title: "Book Service", href: "/booking" },
  ]

  return (
    <>
      <JsonLdSchema
        type="service"
        data={{
          serviceName: "Odor Elimination San Antonio",
          description: "Professional odor elimination and sanitization service in San Antonio, TX",
          price: "90",
        }}
      />

      <div className="flex flex-col">
        <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Odor Elimination" }]} />
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">
                  Odor Elimination <span className="text-primary">San Antonio</span>
                </h1>
                <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                  Professional odor elimination and sanitization services in San Antonio. We permanently remove smoke,
                  pet, food, and mildew odors using advanced techniques and professional-grade products.
                </p>
                <div className="mb-6 flex flex-wrap gap-4">
                  <div className="rounded-lg border border-border bg-card px-4 py-2">
                    <div className="text-2xl font-bold text-primary">$90+</div>
                    <div className="text-sm text-muted-foreground">Starting Price</div>
                  </div>
                  <div className="rounded-lg border border-border bg-card px-4 py-2">
                    <div className="text-2xl font-bold text-primary">2-4</div>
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
                  src="/fresh-clean-car-interior-professional-odor-removal.jpg"
                  alt="Professional odor elimination service in San Antonio - fresh clean car interior"
                  className="rounded-2xl border border-border object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-3xl font-bold">Our Odor Elimination Process</h2>
              <div className="space-y-6 text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  At One Detail At A Time, we provide comprehensive odor elimination services throughout San Antonio,
                  including Stone Oak, Alamo Heights, Medical Center, and all surrounding areas. Our multi-step process
                  targets odor sources at the molecular level for permanent removal.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-lg border border-border bg-card p-6">
                    <h3 className="mb-3 text-xl font-semibold text-foreground">Deep Cleaning Phase</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Complete interior vacuum and extraction</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Enzyme-based odor neutralization</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>HVAC system cleaning and treatment</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-border bg-card p-6">
                    <h3 className="mb-3 text-xl font-semibold text-foreground">Advanced Treatment</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Ozone treatment for stubborn odors</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Antimicrobial sanitization</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Fresh scent sealing protection</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <h3 className="mb-4 mt-8 text-2xl font-bold text-foreground">Common Odors We Eliminate</h3>
                <p className="leading-relaxed">
                  We specialize in removing all types of vehicle odors including cigarette and cigar smoke, pet odors
                  from accidents or wet fur, food and beverage spills, mildew and mold from water damage, and general
                  musty or stale odors. Our San Antonio odor elimination service uses professional-grade products and
                  equipment that permanently neutralize odors rather than just masking them.
                </p>

                <h3 className="mb-4 mt-8 text-2xl font-bold text-foreground">Serving All of San Antonio</h3>
                <p className="leading-relaxed">
                  Our odor elimination and sanitization services are available throughout San Antonio, TX, including
                  Stone Oak, Alamo Heights, Medical Center, Northwest Side, Northeast Side, North Side, Downtown, and
                  all surrounding neighborhoods within a 25-mile radius.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-card py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-3xl font-bold">Learn More About Odor Removal</h2>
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
