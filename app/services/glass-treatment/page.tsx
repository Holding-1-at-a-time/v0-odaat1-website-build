import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Phone, MapPin, Star, CheckCircle2 } from "lucide-react"
import { Breadcrumb } from "@/components/breadcrumb"
import { CTASection } from "@/components/cta-section"
import { ServiceSchema } from "@/components/json-ld-schema"

export const metadata: Metadata = {
  title: "Glass Treatment & Rain Repellent San Antonio | Windshield Coating | One Detail At A Time",
  description:
    "Professional glass treatment and rain repellent application in San Antonio TX. Hydrophobic windshield coating improves visibility and safety. Serving Stone Oak, Alamo Heights.",
  keywords: [
    "glass treatment san antonio",
    "rain repellent windshield",
    "hydrophobic glass coating",
    "rain-x application",
    "windshield water repellent",
  ],
  alternates: {
    canonical: "https://odaat1.com/services/glass-treatment",
  },
}

export default function GlassTreatmentPage() {
  const clusterTopics = [
    { title: "How Glass Treatment Works", href: "/services/glass-treatment/how-it-works" },
    { title: "Benefits of Rain Repellent", href: "/services/glass-treatment/benefits" },
    { title: "Treatment Longevity", href: "/services/glass-treatment/longevity" },
    { title: "Glass Treatment vs Wiper Blades", href: "/services/glass-treatment/vs-wipers" },
    { title: "Maintenance & Reapplication", href: "/services/glass-treatment/maintenance" },
    { title: "Book Glass Treatment", href: "/booking?service=glass-treatment" },
  ]

  return (
    <>
      <ServiceSchema serviceName="Glass Treatment" serviceSlug="glass-treatment" />

      <div className="min-h-screen">
        <Breadcrumb
          items={[
            { label: "Services", href: "/services" },
            { label: "Glass Treatment San Antonio", href: "/services/glass-treatment" },
          ]}
        />

        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
                  Professional Glass Treatment & Rain Repellent San Antonio
                </h1>
                <p className="text-xl text-muted-foreground mb-6 text-pretty">
                  Hydrophobic glass treatment serving Stone Oak, Alamo Heights, and all San Antonio. Improve visibility,
                  safety, and driving comfort with professional rain repellent application.
                </p>
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-primary fill-primary" />
                    <span className="font-semibold">5.0 Rating (28 Reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>IDA Certified</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" className="gap-2">
                    <Link href="/booking?service=glass-treatment">
                      <Phone className="h-5 w-5" />
                      Book Treatment
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href="tel:+17262071007">(726) 207-1007</a>
                  </Button>
                </div>
              </div>
              <div className="relative h-[400px] lg:h-[500px]">
                <Image
                  src="/car-windshield-rain-repellent-water-beading-clea.jpg"
                  alt="Professional glass treatment San Antonio showing water beading on windshield"
                  fill
                  className="object-cover rounded-lg"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* What is Glass Treatment */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">What is Hydrophobic Glass Treatment?</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Hydrophobic glass treatment is a specialized coating applied to windshields and windows that causes
                water to bead up and roll off the glass surface. This dramatically improves visibility in rain, reduces
                wiper use, and enhances driving safety.
              </p>
              <p className="text-lg text-muted-foreground">
                At One Detail At A Time, we use professional-grade rain repellent products that last significantly
                longer than consumer products, providing superior performance for San Antonio drivers.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Benefits of Professional Glass Treatment</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  title: "Enhanced Visibility",
                  description: "Water beads and rolls off instantly, providing crystal-clear views in rain",
                },
                {
                  title: "Improved Safety",
                  description: "Better visibility means faster reaction times and safer driving conditions",
                },
                {
                  title: "Reduced Wiper Use",
                  description: "At highway speeds, you may not need wipers at all in light rain",
                },
                {
                  title: "Easier Cleaning",
                  description: "Bugs, dirt, and road grime wipe away easily from treated glass",
                },
                {
                  title: "Night Driving",
                  description: "Reduces glare and streaking from headlights in wet conditions",
                },
                {
                  title: "Long-Lasting Protection",
                  description: "Professional application lasts 6-12 months with proper care",
                },
              ].map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Glass Treatment Process</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Surface Preparation",
                  description: "Deep clean glass to remove all contaminants, oils, and residues",
                },
                {
                  step: "02",
                  title: "Clay Bar Treatment",
                  description: "Remove embedded particles and create perfectly smooth surface",
                },
                {
                  step: "03",
                  title: "Coating Application",
                  description: "Apply professional-grade hydrophobic coating evenly across glass",
                },
                {
                  step: "04",
                  title: "Curing & Buffing",
                  description: "Allow proper cure time and buff to perfect clarity and water repellency",
                },
              ].map((item) => (
                <Card key={item.step} className="p-6">
                  <div className="text-4xl font-bold text-primary/20 mb-4">{item.step}</div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Treatment Areas */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Surfaces We Treat</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {[
                { title: "Windshield", description: "Front windshield for maximum visibility improvement" },
                { title: "Side Windows", description: "Driver and passenger windows for better side visibility" },
                { title: "Rear Window", description: "Rear windshield for improved backing visibility" },
                { title: "Side Mirrors", description: "Side mirror glass for safer lane changes in rain" },
              ].map((area) => (
                <Card key={area.title} className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{area.title}</h3>
                  <p className="text-muted-foreground">{area.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Glass Treatment Services Throughout San Antonio</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Serving Stone Oak, Alamo Heights, Medical Center, North Side, and all San Antonio neighborhoods.
                Professional glass treatment that improves driving safety and visibility.
              </p>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>11692 Bricken Circle, San Antonio, TX 78233</span>
              </div>
            </div>
          </div>
        </section>

        {/* Related Topics */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">Learn More About Glass Treatment</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {clusterTopics.map((topic) => (
                <Link key={topic.href} href={topic.href}>
                  <Card className="p-6 hover:border-primary transition-colors h-full">
                    <h3 className="font-semibold mb-2">{topic.title}</h3>
                    <p className="text-sm text-primary">Learn more →</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </div>
    </>
  )
}
