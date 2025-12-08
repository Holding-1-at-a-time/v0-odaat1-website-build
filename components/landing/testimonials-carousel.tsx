"use client"

import { useState } from "react"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "Michael Rodriguez",
    location: "Stone Oak, San Antonio",
    rating: 5,
    text: "Absolutely incredible service! My BMW looks better than the day I bought it. The ceramic coating is amazing and the valet service saved me so much time. Plus, I love that they support local charities!",
    service: "Ceramic Coating",
  },
  {
    name: "Sarah Mitchell",
    location: "Alamo Heights",
    rating: 5,
    text: "One Detail At A Time transformed my car's interior. Pet hair completely gone, stains removed, and it smells fresh again. The team was professional, punctual, and the results speak for themselves.",
    service: "Interior Deep Cleansing",
  },
  {
    name: "David Chen",
    location: "Northwest Side",
    rating: 5,
    text: "Best auto detailing in San Antonio, hands down. The paint correction removed all the swirl marks and my car's paint looks flawless. Their attention to detail is unmatched.",
    service: "Paint Correction",
  },
  {
    name: "Jennifer Martinez",
    location: "Medical Center",
    rating: 5,
    text: "I've been using their services for 2 years now. Always consistent, always excellent. The valet option is perfect for my busy schedule. Highly recommend to anyone who values their vehicle!",
    service: "Regular Detailing",
  },
]

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[currentIndex]

  return (
    <section className="py-20 bg-primary/5">
      <div className="container max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">What Our Clients Say</h2>
          <p className="text-xl text-muted-foreground">Join 28+ satisfied customers across San Antonio</p>
        </div>

        <div className="relative">
          <div className="rounded-2xl border-2 bg-card p-12 shadow-xl">
            <div className="flex justify-center mb-6" role="img" aria-label={`${current.rating} out of 5 stars`}>
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-primary text-primary" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="text-center space-y-6">
              <p className="text-2xl font-medium text-balance italic">"{current.text}"</p>
              <footer className="space-y-1">
                <p className="font-semibold text-lg">{current.name}</p>
                <p className="text-sm text-muted-foreground">
                  {current.location} • {current.service}
                </p>
              </footer>
            </blockquote>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prevTestimonial} className="rounded-full bg-transparent">
            <Button variant="outline" size="icon" onClick={prevTestimonial} className="rounded-full bg-transparent" aria-label="Previous testimonial">
              <ChevronLeft className="h-5 w-5" />
            </Button>              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? "w-8 bg-primary" : "w-2 bg-primary/30 hover:bg-primary/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" onClick={nextTestimonial} className="rounded-full bg-transparent">
              <ChevronRight className="h-5 w-5" />
            <Button variant="outline" size="icon" onClick={nextTestimonial} className="rounded-full bg-transparent" aria-label="Next testimonial">
              <ChevronRight className="h-5 w-5" />
            </Button>      </div>
    </section>
  )
}
