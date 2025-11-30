import type { Metadata } from "next"
import { Suspense } from "react"
import { BookingForm } from "@/components/booking-form"
import { Breadcrumb } from "@/components/breadcrumb"
import { BUSINESS_INFO } from "@/lib/constants"
import { Phone, MapPin, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Book Auto Detailing Service San Antonio | One Detail At A Time",
  description:
    "Schedule professional auto detailing services in San Antonio, TX. Same-day appointments available. Serving Stone Oak, Alamo Heights, and all San Antonio areas.",
  alternates: {
    canonical: "https://odaat1.com/booking",
  },
  openGraph: {
    title: "Book Auto Detailing - San Antonio TX",
    description: "Schedule professional auto detailing services. IDA certified, 28+ five-star reviews.",
    url: "https://odaat1.com/booking",
  },
}

export default function BookingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Auto Detailing Booking",
            provider: {
              "@type": "AutoRepair",
              name: BUSINESS_INFO.name,
              telephone: BUSINESS_INFO.phone,
              address: {
                "@type": "PostalAddress",
                streetAddress: BUSINESS_INFO.address.street,
                addressLocality: BUSINESS_INFO.address.city,
                addressRegion: BUSINESS_INFO.address.state,
                postalCode: BUSINESS_INFO.address.zip,
              },
            },
            areaServed: {
              "@type": "City",
              name: "San Antonio",
            },
          }),
        }}
      />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Book Service", href: "/booking" },
        ]}
      />

      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Book Your Auto Detailing Service in San Antonio
            </h1>

            <p className="text-lg text-muted-foreground mb-8">
              Schedule your professional auto detailing service with San Antonio's highest-rated detailing company.
              Same-day appointments available for most services in Stone Oak, Alamo Heights, and all San Antonio
              neighborhoods.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Call Us Directly</h3>
                  <a
                    href={`tel:${BUSINESS_INFO.phone.replace(/\D/g, "")}`}
                    className="text-primary hover:underline text-lg font-medium"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                  <p className="text-sm text-muted-foreground mt-1">
                    Prefer to speak with us? Call for immediate assistance.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Business Hours</h3>
                  <p className="text-muted-foreground">Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p className="text-muted-foreground">Saturday: 9:00 AM - 3:00 PM</p>
                  <p className="text-muted-foreground">Sunday: Closed</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Service Areas</h3>
                  <p className="text-muted-foreground">
                    We service all San Antonio neighborhoods including Stone Oak, Alamo Heights, Medical Center,
                    Northwest Side, Northeast Side, North Side, and Downtown.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border rounded-lg p-6">
              <h3 className="font-semibold mb-3">What to Expect</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Confirmation within 24 hours
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  IDA certified professional detailers
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  Premium products and equipment
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  100% satisfaction guarantee
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:sticky lg:top-24 h-fit">
            <Suspense fallback={<BookingFormSkeleton />}>
              <BookingForm />
            </Suspense>
          </div>
        </div>
      </div>
    </>
  )
}

function BookingFormSkeleton() {
  return (
    <div className="bg-card border rounded-lg p-8 animate-pulse">
      <div className="h-8 bg-muted rounded mb-6 w-3/4" />
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-10 bg-muted rounded" />
        ))}
        <div className="h-12 bg-muted rounded" />
      </div>
    </div>
  )
}
