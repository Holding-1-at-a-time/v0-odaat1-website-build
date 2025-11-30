"use client"

import { useQuery } from "convex/react"
import { Star, MapPin } from "lucide-react"

interface Review {
  _id: string
  customerName: string
  rating: number
  comment: string
  location?: string
  serviceSlug?: string
  verified?: boolean
  createdAt: number
}

export function ReviewsList() {
  const reviews = useQuery("reviews:getAll" as any) as Review[] | undefined

  if (reviews === undefined) {
    return <ReviewsListSkeleton />
  }

  if (reviews.length === 0) {
    return (
      <div className="bg-card border rounded-lg p-12 text-center">
        <p className="text-muted-foreground">No reviews yet. Be the first to leave a review!</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <div key={review._id} className="bg-card border rounded-lg p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
              <span className="text-lg font-bold text-primary">{review.customerName.charAt(0).toUpperCase()}</span>
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="font-semibold">{review.customerName}</h3>
                  {review.location && (
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {review.location}
                    </div>
                  )}
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= review.rating ? "text-primary fill-primary" : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-muted-foreground mb-2">{review.comment}</p>

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                {review.serviceSlug && (
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    {review.serviceSlug
                      .split("-")
                      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(" ")}
                  </span>
                )}
                {review.verified && <span className="text-primary">✓ Verified Customer</span>}
                <span>{new Date(review.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function ReviewsListSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-card border rounded-lg p-6 animate-pulse">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-muted rounded-full" />
            <div className="flex-1 space-y-3">
              <div className="h-4 bg-muted rounded w-1/4" />
              <div className="h-4 bg-muted rounded w-full" />
              <div className="h-4 bg-muted rounded w-3/4" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
