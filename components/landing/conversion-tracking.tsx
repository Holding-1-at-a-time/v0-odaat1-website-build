"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

interface ConversionTrackingProps {
  serviceName: string
  neighborhood?: string
}

export function ConversionTracking({ serviceName, neighborhood }: ConversionTrackingProps) {
  const pathname = usePathname()

  useEffect(() => {
    // Track page view
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "landing_page_view", {
        service: serviceName,
        neighborhood: neighborhood || "general",
        page_path: pathname,
      })
    }

    console.log("[v0] Landing page view tracked:", { serviceName, neighborhood, pathname })
  }, [serviceName, neighborhood, pathname])

  return null
}

// Extend Window type for gtag
declare global {
  interface Window {
    gtag?: (command: string, action: string, params: Record<string, any>) => void
  }
}
