import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumb } from "@/components/breadcrumb"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Book Auto Detailing Appointment San Antonio | One Detail At A Time",
  description:
    "Schedule your professional auto detailing appointment in San Antonio. Easy online booking for all detailing services. IDA certified experts.",
}

export default function AutoDetailingBookingPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: "Services", href: "/services" },
              { label: "Auto Detailing", href: "/services/auto-detailing" },
              { label: "Book Appointment" },
            ]}
          />
          <Link
            href="/services/auto-detailing"
            className="mb-6 inline-flex items-center text-sm text-primary hover:underline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Auto Detailing
          </Link>
          <h1 className="mb-4 text-4xl font-bold">Book Auto Detailing Appointment</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Schedule your professional auto detailing service in San Antonio.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <p className="mb-6 text-lg text-muted-foreground">
                To book your auto detailing appointment, please call us directly or visit our main booking page.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                  Go to Booking Page
                </Link>
                <a
                  href="tel:7262071007"
                  className="inline-flex items-center justify-center rounded-md border border-border bg-background px-6 py-3 text-sm font-medium hover:bg-accent"
                >
                  Call (726) 207-1007
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
