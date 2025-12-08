import { MapPin, Clock, Navigation } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface LocationContentProps {
  neighborhood: string
  distance: string
  landmarks: string[]
  serviceName: string
}

export function LocationSpecificContent({ neighborhood, distance, landmarks, serviceName }: LocationContentProps) {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Proudly Serving {neighborhood}, San Antonio</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional {serviceName} with free valet service to your {neighborhood} location
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card className="p-6 text-center">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-semibold text-lg mb-2">Your Neighborhood</h3>
            <p className="text-muted-foreground">{neighborhood}</p>
          </Card>

          <Card className="p-6 text-center">
            <Clock className="w-12 h-12 text-primary mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-semibold text-lg mb-2">Travel Time</h3>
            <p className="text-muted-foreground">{distance} from our location</p>
          </Card>

          <Card className="p-6 text-center">
            <Navigation className="w-12 h-12 text-primary mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-semibold text-lg mb-2">Free Valet</h3>
            <p className="text-muted-foreground">We come to you</p>
          </Card>
        </div>

        <div className="mt-12 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4 text-center">Familiar with Your Area</h3>
          <p className="text-muted-foreground text-center mb-6">
            We regularly service vehicles near these {neighborhood} landmarks:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {landmarks.map((landmark, index) => (
              <span key={index} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                {landmark}
              </span>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button size="lg" asChild>
              <a href="#booking-form">Book Your {neighborhood} Appointment</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
