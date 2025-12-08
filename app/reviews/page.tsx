import type { Metadata } from "next"
import { Breadcrumb } from "@/components/breadcrumb"
import { ReviewsList } from "@/components/reviews-list"
import { ReviewForm } from "@/components/review-form"
import { Star } from "lucide-react"
import { BUSINESS_INFO } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Customer Reviews - Auto Detailing San Antonio | One Detail At A Time",
  description:
    "47+ five-star reviews from satisfied customers in San Antonio. Read real testimonials from Stone Oak, Alamo Heights, and all San Antonio neighborhoods.",
  alternates: {
    canonical: "https://odaat1.com/reviews",
  },
  openGraph: {
    title: "Customer Reviews - San Antonio Auto Detailing",
    description:
      "47+ five-star reviews. See why San Antonio trusts One Detail At A Time for professional auto detailing.",
    url: "https://odaat1.com/reviews",
  },
}

export default function ReviewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: BUSINESS_INFO.name,
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "47",
              bestRating: "5",
              worstRating: "5",
            },
          }),
        }}
      />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Reviews", href: "/reviews" },
        ]}
      />

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Customer Reviews San Antonio</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Read what our satisfied customers in Stone Oak, Alamo Heights, and throughout San Antonio are saying about
            our professional auto detailing services.
          </p>

          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 text-primary fill-primary" />
              ))}
            </div>
            <span className="text-2xl font-bold">4.9</span>
            <span className="text-muted-foreground">out of 5</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Customer Testimonials</h2>
            <ReviewsList />
          </div>

          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-card border rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Leave a Review</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Share your experience with One Detail At A Time to help other San Antonio residents find quality auto
                detailing services.
              </p>
              <ReviewForm />
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
              <h3 className="font-semibold mb-3">Why Choose Us?</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  47+ Five-Star Reviews
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  IDA Certified Professionals
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  10+ Years Experience
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  Satisfaction Guaranteed
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
