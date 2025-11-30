import type { Metadata } from "next"
import Link from "next/link"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, DollarSign, Shield, Sparkles, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Benefits of Professional Auto Detailing San Antonio | Why It's Worth It",
  description:
    "Discover the benefits of professional auto detailing: increased resale value, paint protection, improved appearance, and more. Expert insights from San Antonio's trusted detailers.",
  keywords: [
    "auto detailing benefits san antonio",
    "why detail your car",
    "car detailing value",
    "professional detailing worth it",
  ],
}

export default function DetailingBenefitsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: "Services", href: "/services" },
              { label: "Auto Detailing", href: "/services/auto-detailing" },
              { label: "Benefits of Professional Detailing" },
            ]}
          />
          <Link
            href="/services/auto-detailing"
            className="mb-6 inline-flex items-center text-sm text-primary hover:underline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Auto Detailing
          </Link>
          <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">Benefits of Professional Auto Detailing</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Why professional detailing is a smart investment for your vehicle in San Antonio.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Increased Resale Value</h3>
                <p className="text-sm text-muted-foreground">
                  Well-maintained vehicles sell faster and for higher prices
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Paint Protection</h3>
                <p className="text-sm text-muted-foreground">Prevent oxidation, fading, and environmental damage</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Enhanced Appearance</h3>
                <p className="text-sm text-muted-foreground">Maintain that showroom shine year-round</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Time Savings</h3>
                <p className="text-sm text-muted-foreground">Professional results without the DIY effort</p>
              </CardContent>
            </Card>
          </div>

          <div className="mx-auto max-w-3xl space-y-6 text-muted-foreground leading-relaxed">
            <h2 className="text-2xl font-bold text-foreground">Financial Benefits</h2>

            <p>
              Professional auto detailing is an investment that pays dividends. Studies show that well-maintained
              vehicles can sell for 10-20% more than comparable vehicles in average condition. For a $30,000 vehicle,
              that's $3,000-6,000 in additional resale value—far exceeding the cost of regular professional detailing.
            </p>

            <p>
              Beyond resale value, professional detailing prevents costly repairs. Regular cleaning and protection
              prevent paint oxidation that would require expensive paint correction or repainting. Interior detailing
              prevents permanent staining and wear that diminishes value and driving enjoyment.
            </p>

            <h2 className="pt-6 text-2xl font-bold text-foreground">Protection from San Antonio's Climate</h2>

            <p>
              San Antonio's intense UV radiation and high temperatures are particularly harsh on vehicles. Professional
              detailing provides crucial protection against these environmental factors. Quality sealants and coatings
              act as a barrier, absorbing UV damage before it reaches your paint's clear coat.
            </p>

            <p>
              Summer temperatures exceeding 100°F accelerate paint degradation and interior material deterioration.
              Professional-grade protectants used in detailing services provide superior heat resistance compared to
              consumer products, extending the life of both exterior and interior surfaces.
            </p>

            <h2 className="pt-6 text-2xl font-bold text-foreground">Health and Safety Benefits</h2>

            <p>
              Professional interior detailing eliminates bacteria, allergens, and contaminants that accumulate in
              upholstery, carpets, and air vents. This is especially important for families with children or individuals
              with allergies. Our steam cleaning process kills bacteria and removes allergens that regular vacuuming
              misses.
            </p>

            <p>
              Proper headlight restoration, often included in comprehensive detailing packages, significantly improves
              nighttime visibility and driving safety. Oxidized headlights can reduce light output by up to 80%,
              creating dangerous driving conditions.
            </p>

            <h2 className="pt-6 text-2xl font-bold text-foreground">Professional vs. DIY Detailing</h2>

            <p>
              While DIY detailing is possible, professional services deliver superior results through specialized
              equipment, commercial-grade products, and expert technique. Professional-grade buffers, extractors, and
              steamers achieve results impossible with consumer equipment.
            </p>

            <p>
              Perhaps most importantly, professional detailers know how to avoid common mistakes that can damage your
              vehicle. Improper buffing techniques can burn through clear coat, incorrect products can stain interiors,
              and aggressive washing can create scratches. Professional expertise eliminates these risks.
            </p>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold text-foreground">Related Topics</h3>
              <div className="space-y-2">
                <Link href="/services/auto-detailing/paint-protection" className="block text-primary hover:underline">
                  Paint Protection Methods →
                </Link>
                <Link
                  href="/services/auto-detailing/diy-vs-professional"
                  className="block text-primary hover:underline"
                >
                  DIY vs Professional Detailing →
                </Link>
                <Link href="/services/auto-detailing/pricing-guide" className="block text-primary hover:underline">
                  Auto Detailing Pricing Guide →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Experience the Benefits Firsthand"
        description="See why professional detailing is worth the investment. Book your appointment today and discover the One Detail At A Time difference."
      />
    </div>
  )
}
