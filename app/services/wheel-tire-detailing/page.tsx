import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Breadcrumb } from "@/components/breadcrumb"
import { CTASection } from "@/components/cta-section"
import { JsonLdSchema } from "@/components/json-ld-schema"
import { CheckCircle, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Wheel & Tire Detailing San Antonio | Professional Cleaning & Protection",
  description:
    "Expert wheel and tire detailing in San Antonio. Deep cleaning, tire shine, and protective coating. Serving Stone Oak, Alamo Heights, and all San Antonio areas. Starting at $60.",
  alternates: {
    canonical: "https://odaat1.com/services/wheel-tire-detailing",
  },
}

export default function WheelTireDetailingPage() {
  const clusterTopics = [
    { title: "Brake Dust Removal", href: "/services/wheel-tire-detailing/brake-dust-removal" },
    { title: "Tire Dressing Options", href: "/services/wheel-tire-detailing/tire-dressing" },
    { title: "Wheel Protection", href: "/services/wheel-tire-detailing/wheel-protection" },
    { title: "Rim Polishing", href: "/services/wheel-tire-detailing/rim-polishing" },
    { title: "Tire Cleaning Process", href: "/services/wheel-tire-detailing/cleaning-process" },
    { title: "Book Service", href: "/booking" },
  ]

  return (
    <>
      <JsonLdSchema
        type="service"
        data={{
          serviceName: "Wheel & Tire Detailing San Antonio",
          description: "Professional wheel and tire detailing service in San Antonio, TX",
          price: "60",
        }}
      />

      <div className="flex flex-col">
        <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: "Wheel & Tire Detailing" }]} />
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">
                  Wheel & Tire Detailing <span className="text-primary">San Antonio</span>
                </h1>
                <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                  Professional wheel and tire detailing services in San Antonio. We remove brake dust, road grime, and
                  contaminants while restoring your wheels and tires to showroom condition.
                </p>
                <div className="mb-6 flex flex-wrap gap-4">
                  <div className="rounded-lg border border-border bg-card px-4 py-2">
                    <div className="text-2xl font-bold text-primary">$60+</div>
                    <div className="text-sm text-muted-foreground">Starting Price</div>
                  </div>
                  <div className="rounded-lg border border-border bg-card px-4 py-2">
                    <div className="text-2xl font-bold text-primary">45-90</div>
                    <div className="text-sm text-muted-foreground">Minutes</div>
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
                  src="/clean-shiny-car-wheels-and-tires-professional-deta.jpg"
                  alt="Professional wheel and tire detailing service in San Antonio"
                  className="rounded-2xl border border-border object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <h2 className="mb-8 text-3xl font-bold">Our Wheel & Tire Detailing Process</h2>
              <div className="space-y-6 text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  At One Detail At A Time, we specialize in professional wheel and tire detailing throughout San
                  Antonio, including Stone Oak, Alamo Heights, and Medical Center areas. Our comprehensive process
                  ensures every wheel and tire is thoroughly cleaned and protected.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-lg border border-border bg-card p-6">
                    <h3 className="mb-3 text-xl font-semibold text-foreground">Wheel Cleaning</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Brake dust removal with pH-balanced cleaners</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Deep cleaning of wheel barrels and spokes</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Iron decontamination for stubborn deposits</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-border bg-card p-6">
                    <h3 className="mb-3 text-xl font-semibold text-foreground">Tire Treatment</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Thorough tire sidewall cleaning</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>Professional tire dressing application</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>UV protection to prevent cracking</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <h3 className="mb-4 mt-8 text-2xl font-bold text-foreground">
                  Why Professional Wheel & Tire Detailing Matters
                </h3>
                <p className="leading-relaxed">
                  Your wheels and tires face constant assault from brake dust, road salt, tar, and environmental
                  contaminants. Regular professional cleaning not only improves appearance but also protects against
                  corrosion and premature aging. Our San Antonio wheel detailing service uses specialized products and
                  techniques that safely clean without damaging wheel finishes or tire rubber.
                </p>

                <h3 className="mb-4 mt-8 text-2xl font-bold text-foreground">Service Areas in San Antonio</h3>
                <p className="leading-relaxed">
                  We provide wheel and tire detailing services throughout San Antonio, including Stone Oak, Alamo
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
              <h2 className="mb-8 text-3xl font-bold">Learn More About Wheel & Tire Care</h2>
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
