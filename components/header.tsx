"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BUSINESS_INFO } from "@/lib/constants"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <span className="text-xl font-bold text-primary-foreground">OD</span>
          </div>
          <div className="hidden flex-col md:flex">
            <span className="text-sm font-bold leading-none text-foreground">One Detail At A Time</span>
            <span className="text-xs text-muted-foreground">San Antonio Auto Detailing</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center space-x-8 md:flex">
          <Link href="/services" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Services
          </Link>
          <Link href="/about" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            About
          </Link>
          <Link href="/reviews" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Reviews
          </Link>
          <Link href="/contact" className="text-sm font-medium text-foreground transition-colors hover:text-primary">
            Contact
          </Link>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="hidden md:flex" asChild>
            <a href={`tel:${BUSINESS_INFO.phone.replace(/[^0-9]/g, "")}`}>
              <Phone className="mr-2 h-4 w-4" />
              {BUSINESS_INFO.phone}
            </a>
          </Button>
          <Button size="sm" asChild>
            <Link href="/booking">Book Now</Link>
          </Button>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="container mx-auto space-y-1 px-4 py-4">
            <Link
              href="/services"
              className="block rounded-md px-3 py-2 text-base font-medium hover:bg-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/about"
              className="block rounded-md px-3 py-2 text-base font-medium hover:bg-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/reviews"
              className="block rounded-md px-3 py-2 text-base font-medium hover:bg-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              Reviews
            </Link>
            <Link
              href="/contact"
              className="block rounded-md px-3 py-2 text-base font-medium hover:bg-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <a
              href={`tel:${BUSINESS_INFO.phone.replace(/[^0-9]/g, "")}`}
              className="flex items-center rounded-md px-3 py-2 text-base font-medium hover:bg-accent"
            >
              <Phone className="mr-2 h-4 w-4" />
              {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
