"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"
import { BUSINESS_INFO } from "@/lib/constants"

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA after scrolling 500px
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t shadow-lg animate-in slide-in-from-bottom duration-300">
      <div className="container py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <p className="font-semibold">Ready to transform your vehicle?</p>
            <p className="text-sm text-muted-foreground">Book today • Free valet service • 20% deposit</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button size="lg" className="flex-1 sm:flex-initial" asChild>
              <a href="#booking-form">Schedule Now</a>
            </Button>
            <Button size="lg" variant="outline" className="flex-1 sm:flex-initial bg-transparent" asChild>
              <a href={`tel:${BUSINESS_INFO.phone}`}>
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
