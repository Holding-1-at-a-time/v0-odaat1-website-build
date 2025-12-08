import Link from "next/link"
import { MapPin } from "lucide-react"

interface ServiceAreaLinksProps {
  serviceSlug: string
  serviceName: string
  availableNeighborhoods: Array<{
    name: string
    slug: string
  }>
}

export function ServiceAreaLinks({ serviceSlug, serviceName, availableNeighborhoods }: ServiceAreaLinksProps) {
  return (
    <section className="bg-background py-12 border-t">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">{serviceName} by San Antonio Neighborhood</h2>
          </div>

          <p className="text-muted-foreground mb-6">
            We provide valet {serviceName.toLowerCase()} service throughout San Antonio. Select your neighborhood for
            location-specific information:
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {availableNeighborhoods.map((neighborhood) => (
              <Link
                key={neighborhood.slug}
                href={`/landing/${serviceSlug}-${neighborhood.slug}`}
                className="p-3 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors text-center"
              >
                <span className="font-medium text-sm">{neighborhood.name}</span>
              </Link>
            ))}
          </div>

          <p className="text-sm text-muted-foreground mt-6 text-center">
            Don't see your neighborhood? We service all of San Antonio and surrounding areas within 25 miles.
            <Link href="/contact" className="text-primary hover:underline ml-1">
              Contact us
            </Link>{" "}
            to confirm availability.
          </p>
        </div>
      </div>
    </section>
  )
}
