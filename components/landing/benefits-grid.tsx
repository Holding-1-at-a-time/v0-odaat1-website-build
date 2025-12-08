import { Clock, Sparkles, Shield, MapPin, Heart, Star } from "lucide-react"

const benefits = [
  {
    icon: Clock,
    title: "Save Valuable Time",
    description:
      "We come to you! Our valet service means you don't waste time driving to a shop. Focus on what matters while we detail your car.",
  },
  {
    icon: Sparkles,
    title: "Boost Your Confidence",
    description:
      "A clean, well-maintained vehicle reflects positively on you. Feel proud every time you drive or arrive at your destination.",
  },
  {
    icon: Shield,
    title: "Protect Your Investment",
    description:
      "Regular detailing preserves your vehicle's value and protects against wear, stains, and environmental damage.",
  },
  {
    icon: MapPin,
    title: "Convenient Valet Service",
    description:
      "We detail at your home, office, or preferred location throughout San Antonio. No need to disrupt your schedule.",
  },
  {
    icon: Heart,
    title: "Support Local Charity",
    description:
      "10% of profits go to Junior Achievement of South Texas, helping educate local children about business and finance.",
  },
  {
    icon: Star,
    title: "Certified Excellence",
    description:
      "IDA certified professionals with 10+ years of experience and 28 five-star reviews. Your car is in expert hands.",
  },
]

export function BenefitsGrid() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">Why Choose One Detail At A Time?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            More than just detailing—we deliver convenience, confidence, and community impact
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="rounded-xl border bg-card p-8 shadow-sm hover:shadow-lg transition-all hover:border-primary/50"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-bold">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
