"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Phone, MapPin, Star } from "lucide-react"
import { useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import Link from "next/link"

interface HeroWithFormProps {
  serviceName: string
  serviceSlug: string
  headline: string
  subheadline: string
  benefits: string[]
  imageUrl: string
}

export function HeroWithForm({
  serviceName,
  serviceSlug,
  headline,
  subheadline,
  benefits,
  imageUrl,
}: HeroWithFormProps) {
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicleType: "",
    message: "",
  })

  const [privacyConsent, setPrivacyConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createLead = useMutation(api.leads.create)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!privacyConsent) {
      setError("You must agree to the privacy policy to continue")
      return
    }

    try {
      if (!createLead) {
        throw new Error("Service temporarily unavailable. Please try again later.")
      }

      await createLead({
        serviceSlug,
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        vehicleType: formData.vehicleType,
        message: formData.message,
        source: "landing_page",
      })

      setSubmitted(true)
      setTimeout(() => {
        router.push("/booking")
      }, 2000)
    } catch (error) {
      console.error("Failed to submit lead:", error)
      setError(
        error instanceof Error ? error.message : "Failed to submit your request. Please try again or call us directly.",
      )
    }
  }

  return (
    <section className="relative min-h-screen flex items-center py-20">
      <div className="absolute inset-0 z-0">
        <img src={imageUrl || "/placeholder.svg"} alt={serviceName} className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-2 text-primary">
              <MapPin className="h-5 w-5" />
              <span className="text-sm font-medium">San Antonio, TX</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-balance leading-tight">{headline}</h1>
              <p className="text-xl text-muted-foreground text-pretty max-w-xl">{subheadline}</p>
            </div>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <span className="text-sm font-medium">28 Five-Star Reviews</span>
              </div>
              <div className="text-sm font-medium">IDA Certified</div>
              <div className="text-sm font-medium">10+ Years Experience</div>
            </div>

            <ul className="space-y-3">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-primary/10 p-1">
                    <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4 pt-4">
              <Phone className="h-10 w-10 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Call Us Now</p>
                <a href="tel:+17262071007" className="text-2xl font-bold text-primary hover:underline">
                  (726) 207-1007
                </a>
              </div>
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="rounded-2xl border-2 border-primary/20 bg-card p-8 shadow-2xl">
              {!submitted ? (
                <>
                  <div className="mb-6 space-y-2">
                    <h2 className="text-2xl font-bold">Get Your Free Quote</h2>
                    <p className="text-muted-foreground">
                      Fill out the form below and we'll contact you within 24 hours
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(726) 207-1007"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="vehicle">Vehicle Type *</Label>
                      <Input
                        id="vehicle"
                        required
                        value={formData.vehicleType}
                        onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                        placeholder="e.g., 2020 Honda Accord"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Additional Details (Optional)</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your needs..."
                        rows={3}
                      />
                    </div>

                    <div className="flex items-start space-x-3 pt-2">
                      <Checkbox
                        id="privacy-consent"
                        checked={privacyConsent}
                        onCheckedChange={(checked) => setPrivacyConsent(checked as boolean)}
                        required
                      />
                      <div className="space-y-1 leading-none">
                        <Label htmlFor="privacy-consent" className="text-sm cursor-pointer">
                          I agree to the{" "}
                          <Link href="/privacy-policy" className="text-primary hover:underline" target="_blank">
                            Privacy Policy
                          </Link>{" "}
                          and consent to One Detail At A Time collecting and using my personal information to provide
                          services and send appointment communications. *
                        </Label>
                      </div>
                    </div>

                    {error && (
                      <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
                        {error}
                      </div>
                    )}

                    <Button type="submit" size="lg" className="w-full text-lg font-semibold" disabled={!privacyConsent}>
                      Get My Free Quote
                    </Button>

                    <div className="space-y-2">
                      <p className="text-center text-xs text-muted-foreground">
                        <strong>Data Protection:</strong> Your information is encrypted and stored securely. We will
                        never sell or share your data with third parties without your consent.
                      </p>
                      <p className="text-center text-xs text-muted-foreground">
                        A 20% deposit is required to schedule your appointment.
                      </p>
                    </div>
                  </form>
                </>
              ) : (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="mb-2 text-2xl font-bold">Thank You!</h3>
                  <p className="text-muted-foreground">We've received your request and will contact you shortly.</p>
                  <p className="mt-4 text-sm text-muted-foreground">Redirecting to booking page...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
