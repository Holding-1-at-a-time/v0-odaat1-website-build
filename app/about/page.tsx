import type { Metadata } from "next"
import { Award, Users, Target, Heart } from "lucide-react"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { BUSINESS_INFO } from "@/lib/constants"

export const metadata: Metadata = {
  title: "About Us - IDA Certified Auto Detailing San Antonio",
  description: `Learn about One Detail At A Time LLC. IDA certified professionals serving San Antonio since ${BUSINESS_INFO.established}. Expert auto detailing, ceramic coating, and paint correction services.`,
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: "About" }]} />
          <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">About One Detail At A Time</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            San Antonio's trusted auto detailing experts, dedicated to excellence since {BUSINESS_INFO.established}.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 text-3xl font-bold">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in {BUSINESS_INFO.established}, One Detail At A Time LLC was born from a passion for
                  automotive excellence and a commitment to meticulous craftsmanship. What started as a single-person
                  operation in San Antonio has grown into one of the area's most trusted auto detailing services.
                </p>
                <p>
                  Our journey began with a simple philosophy: every vehicle deserves attention to detail that goes
                  beyond the surface. We believe that proper auto detailing is both an art and a science, requiring
                  technical expertise, quality products, and genuine care for each vehicle we service.
                </p>
                <p>
                  Today, as an IDA (International Detailing Association) certified business, we continue to serve the
                  San Antonio community with the same dedication that started it all. From Stone Oak to Alamo Heights,
                  from the Medical Center to Downtown, we've had the privilege of transforming thousands of vehicles and
                  building lasting relationships with our customers.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src="/professional-auto-detailing-shop-san-antonio-texas.jpg"
                  alt="One Detail At A Time auto detailing shop in San Antonio"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance">Our Core Values</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              The principles that guide every service we provide
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Excellence</h3>
              <p className="text-sm text-muted-foreground">
                We never compromise on quality. Every detail matters, and we strive for perfection in every service.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Trust</h3>
              <p className="text-sm text-muted-foreground">
                Building lasting relationships through honest communication and reliable service.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Expertise</h3>
              <p className="text-sm text-muted-foreground">
                IDA certified professionals with years of experience and continuous training.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Passion</h3>
              <p className="text-sm text-muted-foreground">
                Genuine love for automotive care drives us to deliver exceptional results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src="/ida-certified-detailing-professional-working-on-lu.jpg"
                  alt="IDA certified professional performing ceramic coating application"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="mb-6 text-3xl font-bold">Why Choose Us?</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 text-xl font-semibold">IDA Certification</h3>
                  <p className="text-muted-foreground">
                    As certified members of the International Detailing Association, we adhere to the highest industry
                    standards and best practices in auto detailing.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Proven Track Record</h3>
                  <p className="text-muted-foreground">
                    With 28 five-star reviews and years of experience serving San Antonio, we've built a reputation for
                    exceptional results and customer satisfaction.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Premium Products</h3>
                  <p className="text-muted-foreground">
                    We use only the highest quality products and materials, ensuring long-lasting protection and
                    stunning results for your vehicle.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold">Local Expertise</h3>
                  <p className="text-muted-foreground">
                    Understanding San Antonio's climate and driving conditions, we tailor our services to provide
                    optimal protection for vehicles in our area.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Experience the Difference"
        description="Join hundreds of satisfied customers throughout San Antonio. Book your appointment today and discover why One Detail At A Time is the area's most trusted detailing service."
      />
    </div>
  )
}
