import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ServiceCard } from "@/components/service-card"
import { CTASection } from "@/components/cta-section"
import { ReviewCard } from "@/components/review-card"
import { SERVICES, BUSINESS_INFO } from "@/lib/constants"
import { Star, Award, Shield, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-card py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
            <div className="flex flex-col justify-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary w-fit">
                <Award className="h-4 w-4" />
                IDA Certified | 28 Five-Star Reviews
              </div>
              <h1 className="mb-6 text-4xl font-bold leading-tight text-balance md:text-5xl lg:text-6xl">
                Professional Auto Detailing <span className="text-primary">San Antonio</span>
              </h1>
              <p className="mb-8 text-lg leading-relaxed text-muted-foreground md:text-xl">
                Transform your vehicle with expert ceramic coating, paint correction, and detailing services. Serving
                Stone Oak, Alamo Heights, and all San Antonio neighborhoods since {BUSINESS_INFO.established}.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg" className="min-w-[200px]" asChild>
                  <Link href="/booking">Book Appointment</Link>
                </Button>
                <Button size="lg" variant="outline" className="min-w-[200px] bg-transparent" asChild>
                  <Link href="/services">View Services</Link>
                </Button>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-8">
                <div>
                  <div className="mb-1 text-2xl font-bold text-primary">{BUSINESS_INFO.reviewCount}+</div>
                  <div className="text-sm text-muted-foreground">5-Star Reviews</div>
                </div>
                <div>
                  <div className="mb-1 text-2xl font-bold text-primary">
                    {new Date().getFullYear() - BUSINESS_INFO.established}+
                  </div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div>
                  <div className="mb-1 text-2xl font-bold text-primary">1000+</div>
                  <div className="text-sm text-muted-foreground">Cars Detailed</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
                <img
                  src="/luxury-car-ceramic-coating-shine-professional-deta.jpg"
                  alt="Professional auto detailing service in San Antonio - ceramic coating application"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-xl border border-border bg-card p-6 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">IDA Certified</div>
                    <div className="text-xs text-muted-foreground">Professional Excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance md:text-4xl">Premium Auto Detailing Services</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              From ceramic coating to paint correction, we offer comprehensive detailing services to keep your vehicle
              looking its absolute best.
            </p>
          </div>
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
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-card py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance md:text-4xl">Why Choose One Detail At A Time?</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Experience, expertise, and dedication to excellence in every detail.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">IDA Certified</h3>
              <p className="text-sm text-muted-foreground">
                Professionally trained and certified by the International Detailing Association
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">5-Star Rated</h3>
              <p className="text-sm text-muted-foreground">
                28 five-star reviews from satisfied customers across San Antonio
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Premium Products</h3>
              <p className="text-sm text-muted-foreground">
                Only the highest quality products and materials for your vehicle
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Flexible Scheduling</h3>
              <p className="text-sm text-muted-foreground">Convenient appointments that work with your busy schedule</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance md:text-4xl">What Our Customers Say</h2>
            <div className="mb-4 flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-primary text-primary" />
              ))}
              <span className="ml-2 text-lg font-semibold">5.0 ({BUSINESS_INFO.reviewCount} reviews)</span>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ReviewCard
              customerName="Michael Rodriguez"
              rating={5}
              comment="Absolutely incredible work! My car looks brand new after the ceramic coating. The team at One Detail At A Time is professional, knowledgeable, and truly cares about quality. Highly recommend!"
              location="Stone Oak, San Antonio"
              date={new Date("2024-11-15")}
            />
            <ReviewCard
              customerName="Sarah Thompson"
              rating={5}
              comment="Best detailing service in San Antonio! They did a full interior deep clean and paint correction on my SUV. The results exceeded my expectations. Worth every penny!"
              location="Alamo Heights, San Antonio"
              date={new Date("2024-10-28")}
            />
            <ReviewCard
              customerName="David Chen"
              rating={5}
              comment="Professional, reliable, and meticulous. My car's paint has never looked better after their paint correction service. They truly live up to their name - one detail at a time!"
              location="Medical Center, San Antonio"
              date={new Date("2024-10-12")}
            />
          </div>
          <div className="mt-12 text-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="/reviews">Read All Reviews</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="bg-card py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance md:text-4xl">
              Serving San Antonio & Surrounding Areas
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Professional auto detailing services available throughout the San Antonio metro area. We proudly serve
              Stone Oak, Alamo Heights, Medical Center, and all surrounding neighborhoods within a 25-mile radius.
            </p>
            <div className="mb-8 flex flex-wrap justify-center gap-3">
              {[
                "Stone Oak",
                "Alamo Heights",
                "North Side",
                "Medical Center",
                "Northwest Side",
                "Northeast Side",
                "Downtown",
                "Terrell Hills",
              ].map((area) => (
                <span key={area} className="rounded-full border border-border bg-background px-4 py-2 text-sm">
                  {area}
                </span>
              ))}
            </div>
            <Button size="lg" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  )
}
