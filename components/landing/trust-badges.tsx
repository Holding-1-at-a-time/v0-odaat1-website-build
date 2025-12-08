import { Shield, Award, Heart, Star, CheckCircle, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"

export function TrustBadges() {
  const badges = [
    {
      icon: Award,
      title: "IDA Certified",
      description: "International Detailing Association",
    },
    {
      icon: Star,
      title: "28 Five-Star Reviews",
      description: "Verified Google Reviews",
    },
    {
      icon: Shield,
      title: "Fully Insured",
      description: "Licensed & Bonded",
    },
    {
      icon: Heart,
      title: "10% to Charity",
      description: "Supporting Junior Achievement",
    },
    {
      icon: Clock,
      title: "10+ Years Experience",
      description: "Serving San Antonio Since 2019",
    },
    {
      icon: CheckCircle,
      title: "Satisfaction Guaranteed",
      description: "100% Money-Back Promise",
    },
  ]

  return (
    <section className="py-12 bg-muted/50">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Why San Antonio Trusts One Detail At A Time</h2>
          <p className="text-muted-foreground">Professional, certified, and committed to excellence</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map((badge, index) => (
            <Card key={index} className="p-4 text-center hover:shadow-lg transition-shadow">
              <badge.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold text-sm mb-1">{badge.title}</h3>
              <p className="text-xs text-muted-foreground">{badge.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
