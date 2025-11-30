import type { Metadata } from "next"
import { ServiceCard } from "@/components/service-card"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { SERVICES } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Auto Detailing Services San Antonio | Ceramic Coating, Paint Correction",
  description:
    "Professional auto detailing services in San Antonio. Ceramic coating, paint correction, interior detailing, headlight restoration, and more. IDA certified experts serving Stone Oak, Alamo Heights, and all San Antonio.",
}

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: "Services" }]} />
          <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">Auto Detailing Services San Antonio</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Professional automotive care services designed to protect, restore, and enhance your vehicle. From ceramic
            coating to paint correction, we offer comprehensive solutions for all your detailing needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.slug}
                slug={service.slug}
                name={service.name}
                description={service.shortDescription}
                price={service.price}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Professional Detailing */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-center text-3xl font-bold">Why Professional Auto Detailing?</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Professional auto detailing goes far beyond a simple car wash. It's a comprehensive process that
                protects your investment, maintains your vehicle's value, and enhances its appearance for years to come.
              </p>
              <p>
                Our IDA-certified technicians use professional-grade products and techniques that aren't available in
                consumer products. From paint correction that removes years of damage to ceramic coatings that provide
                long-lasting protection, professional detailing delivers results that simply can't be achieved at home.
              </p>
              <p>
                Serving the San Antonio area since 2019, we've helped thousands of vehicle owners protect and restore
                their cars, trucks, and SUVs. Whether you're looking to maintain a new vehicle's showroom shine or
                restore an older vehicle's luster, we have the expertise and equipment to deliver exceptional results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  )
}
