"use client"

import type React from "react"

import { useState } from "react"
import { useMutation } from "convex/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SERVICES } from "@/lib/constants"
import { Calendar, Loader2 } from "lucide-react"

export function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const createBooking = useMutation("bookings:create" as any)

  const [formData, setFormData] = useState({
    serviceSlug: "",
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    vehicleType: "",
    scheduledDate: "",
    scheduledTime: "",
    neighborhood: "",
    notes: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const selectedService = SERVICES.find((s) => s.slug === formData.serviceSlug)

      await createBooking({
        serviceSlug: formData.serviceSlug,
        serviceName: selectedService?.name || formData.serviceSlug,
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        vehicleType: formData.vehicleType || undefined,
        scheduledDate: formData.scheduledDate,
        scheduledTime: formData.scheduledTime,
        neighborhood: formData.neighborhood || undefined,
        notes: formData.notes || undefined,
      })

      setIsSuccess(true)
      setFormData({
        serviceSlug: "",
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        vehicleType: "",
        scheduledDate: "",
        scheduledTime: "",
        neighborhood: "",
        notes: "",
      })
    } catch (error) {
      console.error("Booking error:", error)
      alert("There was an error submitting your booking. Please try calling us directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="bg-card border rounded-lg p-8 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Calendar className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Booking Request Received!</h3>
        <p className="text-muted-foreground mb-6">
          Thank you for choosing One Detail At A Time. We'll contact you within 24 hours to confirm your appointment.
        </p>
        <Button onClick={() => setIsSuccess(false)} variant="outline">
          Book Another Service
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card border rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Request an Appointment</h2>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="service">Service *</Label>
          <Select
            value={formData.serviceSlug}
            onValueChange={(value) => setFormData({ ...formData, serviceSlug: value })}
            required
          >
            <SelectTrigger id="service">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {SERVICES.map((service) => (
                <SelectItem key={service.slug} value={service.slug}>
                  {service.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            type="text"
            value={formData.customerName}
            onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
            required
            placeholder="John Doe"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            value={formData.customerEmail}
            onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
            required
            placeholder="john@example.com"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.customerPhone}
            onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
            required
            placeholder="(726) 207-1007"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="vehicleType">Vehicle Type (Optional)</Label>
          <Input
            id="vehicleType"
            type="text"
            value={formData.vehicleType}
            onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
            placeholder="e.g., Sedan, SUV, Truck"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="date">Preferred Date *</Label>
            <Input
              id="date"
              type="date"
              value={formData.scheduledDate}
              onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
              required
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="time">Preferred Time *</Label>
            <Select
              value={formData.scheduledTime}
              onValueChange={(value) => setFormData({ ...formData, scheduledTime: value })}
              required
            >
              <SelectTrigger id="time">
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="07:00">7:00 AM</SelectItem>
                <SelectItem value="08:00">8:00 AM</SelectItem>
                <SelectItem value="09:00">9:00 AM</SelectItem>
                <SelectItem value="10:00">10:00 AM</SelectItem>
                <SelectItem value="11:00">11:00 AM</SelectItem>
                <SelectItem value="12:00">12:00 PM</SelectItem>
                <SelectItem value="13:00">1:00 PM</SelectItem>
                <SelectItem value="14:00">2:00 PM</SelectItem>
                <SelectItem value="15:00">3:00 PM</SelectItem>
                <SelectItem value="16:00">4:00 PM</SelectItem>
                <SelectItem value="17:00">5:00 PM</SelectItem>
                <SelectItem value="18:00">6:00 PM</SelectItem>
                <SelectItem value="19:00">7:00 PM</SelectItem>
                <SelectItem value="20:00">8:00 PM</SelectItem>
                <SelectItem value="21:00">9:00 PM</SelectItem>
                <SelectItem value="22:00">10:00 PM</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="neighborhood">Neighborhood (Optional)</Label>
          <Select
            value={formData.neighborhood}
            onValueChange={(value) => setFormData({ ...formData, neighborhood: value })}
          >
            <SelectTrigger id="neighborhood">
              <SelectValue placeholder="Select neighborhood" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Stone Oak">Stone Oak</SelectItem>
              <SelectItem value="Alamo Heights">Alamo Heights</SelectItem>
              <SelectItem value="Medical Center">Medical Center</SelectItem>
              <SelectItem value="Northwest Side">Northwest Side</SelectItem>
              <SelectItem value="Northeast Side">Northeast Side</SelectItem>
              <SelectItem value="North Side">North Side</SelectItem>
              <SelectItem value="Downtown">Downtown</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Additional Notes (Optional)</Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Any specific requests or concerns..."
            rows={4}
          />
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Submitting...
            </>
          ) : (
            "Request Appointment"
          )}
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          By submitting this form, you agree to be contacted by One Detail At A Time LLC.
        </p>
      </div>
    </form>
  )
}
