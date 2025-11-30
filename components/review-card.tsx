import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ReviewCardProps {
  customerName: string
  rating: number
  comment: string
  location?: string
  date: Date
}

export function ReviewCard({ customerName, rating, comment, location, date }: ReviewCardProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="font-semibold text-foreground">{customerName}</p>
            {location && <p className="text-xs text-muted-foreground">{location}</p>}
          </div>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < rating ? "fill-primary text-primary" : "fill-muted text-muted"}`}
              />
            ))}
          </div>
        </div>
        <p className="mb-2 text-sm leading-relaxed text-muted-foreground">{comment}</p>
        <p className="text-xs text-muted-foreground">
          {date.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </CardContent>
    </Card>
  )
}
