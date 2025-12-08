import Link from "next/link"
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

interface RelatedService {
  name: string
  slug: string
  description: string
  benefit: string
}

interface RelatedServicesProps {
  currentService: string
  relatedServices: RelatedService[]
}

export function RelatedServices({ currentService, relatedServices }: RelatedServicesProps) {
  return (
    <section className="bg-muted/30 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Maximize Your Vehicle's Protection</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Customers who book {currentService} often combine it with these services for complete care
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {relatedServices.map((service) => (
            <Card key={service.slug} className="p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">{service.name}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <div className="flex items-start gap-2 mb-4 p-3 bg-primary/5 rounded-md">
                <span className="text-primary font-semibold text-sm">Why Add This:</span>
                <span className="text-sm">{service.benefit}</span>
              </div>
              <Link
                href={`/landing/${service.slug}`}
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
              >
                Learn More <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Bundle services and save! Ask about our package pricing when you book.
          </p>
        </div>
      </div>
    </section>
  )
}
