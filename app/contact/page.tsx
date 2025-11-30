import type { Metadata } from "next"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Breadcrumb } from "@/components/breadcrumb"
import { CTASection } from "@/components/cta-section"
import { BUSINESS_INFO, SERVICE_AREAS } from "@/lib/constants"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Contact Us - Auto Detailing San Antonio | One Detail At A Time",
  description: `Contact One Detail At A Time LLC for professional auto detailing services in San Antonio. Call ${BUSINESS_INFO.phone} or visit us at ${BUSINESS_INFO.address}. Serving Stone Oak, Alamo Heights, and all San Antonio areas.`,
}

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: "Contact" }]} />
          <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">Contact Us</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Get in touch with San Antonio's premier auto detailing service. We're here to answer your questions and
            schedule your appointment.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Details */}
            <div>
              <h2 className="mb-8 text-3xl font-bold">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold">Phone</h3>
                    <a
                      href={`tel:${BUSINESS_INFO.phone.replace(/[^0-9]/g, "")}`}
                      className="text-lg text-muted-foreground hover:text-primary"
                    >
                      {BUSINESS_INFO.phone}
                    </a>
                    <p className="mt-1 text-sm text-muted-foreground">Call or text for fastest response</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold">Email</h3>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-lg text-muted-foreground hover:text-primary"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                    <p className="mt-1 text-sm text-muted-foreground">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold">Location</h3>
                    <address className="not-italic text-lg text-muted-foreground">{BUSINESS_INFO.address}</address>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-primary hover:underline"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold">Business Hours</h3>
                    <div className="space-y-1 text-muted-foreground">
                      <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                      <p>Saturday: 9:00 AM - 3:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Button size="lg" asChild>
                  <Link href="/booking">Book Appointment Online</Link>
                </Button>
              </div>
            </div>

            {/* Map */}
            <div>
              <div className="overflow-hidden rounded-2xl border border-border">
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3468.123!2d${BUSINESS_INFO.coordinates.lng}!3d${BUSINESS_INFO.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDM3JzExLjYiTiA5OMKwMjgnMjUuNyJX!5e0!3m2!1sen!2sus!4v1234567890`}
                  width="100%"
                  height="500"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="One Detail At A Time LLC location map"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-center text-3xl font-bold">Service Areas in San Antonio</h2>
            <p className="mb-8 text-center text-lg text-muted-foreground">
              We proudly serve the following San Antonio neighborhoods and surrounding areas within a{" "}
              {BUSINESS_INFO.serviceRadius} radius:
            </p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {SERVICE_AREAS.map((area) => (
                <div key={area} className="rounded-lg border border-border bg-background p-4 text-center">
                  <p className="font-medium">{area}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Don't see your area listed? Contact us to verify service availability in your neighborhood.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Get Started?"
        description="Contact us today to schedule your auto detailing service. We're here to answer any questions and provide expert advice for your vehicle's needs."
      />
    </div>
  )
}
