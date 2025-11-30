"use client"

import type React from "react"

import { useState } from "react"
import { useMutation } from "convex/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, Loader2 } from "lucide-react"

export function ReviewForm() {
  const [rating, setRating] = useState(5)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const createReview = useMutation("reviews:create" as any)

  const [formData, setFormData] = useState({
    customerName: "",
    comment: "",
    location: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await createReview({
        customerName: formData.customerName,
        rating,
        comment: formData.comment,
        location: formData.location || undefined,
      })

      setIsSuccess(true)
      setFormData({ customerName: "", comment: "", location: "" })
      setRating(5)
    } catch (error) {
      console.error("Review error:", error)
      alert("There was an error submitting your review. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="text-center py-6">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
          <Star className="w-6 h-6 text-primary fill-primary" />
        </div>
        <p className="font-semibold mb-2">Thank you!</p>
        <p className="text-sm text-muted-foreground mb-4">Your review has been submitted.</p>
        <Button onClick={() => setIsSuccess(false)} variant="outline" size="sm">
          Submit Another Review
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label>Rating *</Label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                className={`w-8 h-8 ${
                  star <= (hoveredRating || rating) ? "text-primary fill-primary" : "text-muted-foreground"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="reviewName">Your Name *</Label>
        <Input
          id="reviewName"
          type="text"
          value={formData.customerName}
          onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
          required
          placeholder="John Doe"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">Location (Optional)</Label>
        <Select value={formData.location} onValueChange={(value) => setFormData({ ...formData, location: value })}>
          <SelectTrigger id="location">
            <SelectValue placeholder="Select neighborhood" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Stone Oak, San Antonio">Stone Oak</SelectItem>
            <SelectItem value="Alamo Heights, San Antonio">Alamo Heights</SelectItem>
            <SelectItem value="Medical Center, San Antonio">Medical Center</SelectItem>
            <SelectItem value="Northwest Side, San Antonio">Northwest Side</SelectItem>
            <SelectItem value="Northeast Side, San Antonio">Northeast Side</SelectItem>
            <SelectItem value="North Side, San Antonio">North Side</SelectItem>
            <SelectItem value="Downtown, San Antonio">Downtown</SelectItem>
            <SelectItem value="San Antonio, TX">San Antonio (Other)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="reviewComment">Your Review *</Label>
        <Textarea
          id="reviewComment"
          value={formData.comment}
          onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
          required
          placeholder="Tell us about your experience..."
          rows={4}
        />
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Submitting...
          </>
        ) : (
          "Submit Review"
        )}
      </Button>
    </form>
  )
}
