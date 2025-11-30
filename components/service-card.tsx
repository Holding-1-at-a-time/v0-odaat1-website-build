import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface ServiceCardProps {
  slug: string
  name: string
  description: string
  price: string
  image?: string
}

export function ServiceCard({ slug, name, description, price, image }: ServiceCardProps) {
  return (
    <Card className="group overflow-hidden transition-all hover:border-primary">
      <div className="aspect-video overflow-hidden bg-muted">
        <img
          src={
            image ||
            `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(name + " car detailing") || "/placeholder.svg"}`
          }
          alt={`${name} service in San Antonio`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <CardHeader>
        <CardTitle className="text-xl">{name}</CardTitle>
        <p className="text-sm text-primary">{price}</p>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost" className="group/btn w-full" asChild>
          <Link href={`/services/${slug}`}>
            Learn More
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
