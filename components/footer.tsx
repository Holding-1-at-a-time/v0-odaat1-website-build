import Link from "next/link"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { BUSINESS_INFO, SERVICE_AREAS } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">{BUSINESS_INFO.name}</h3>
            <address className="not-italic" itemScope itemType="https://schema.org/LocalBusiness">
              <p className="mb-2 flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span itemProp="address">
                  <span itemProp="streetAddress">11692 Bricken Circle</span>
                  <br />
                  <span itemProp="addressLocality">San Antonio</span>, <span itemProp="addressRegion">TX</span>{" "}
                  <span itemProp="postalCode">78233</span>
                </span>
              </p>
              <p className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <a
                  href={`tel:${BUSINESS_INFO.phone.replace(/[^0-9]/g, "")}`}
                  itemProp="telephone"
                  className="hover:text-primary"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <a href={`mailto:${BUSINESS_INFO.email}`} itemProp="email" className="hover:text-primary">
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p className="flex items-start gap-2 text-sm text-muted-foreground">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>
                  Mon-Fri: 8:00 AM - 6:00 PM
                  <br />
                  Sat: 9:00 AM - 3:00 PM
                  <br />
                  Sun: Closed
                </span>
              </p>
            </address>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/services" className="hover:text-primary">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-primary">
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-primary">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/services/auto-detailing" className="hover:text-primary">
                  Auto Detailing
                </Link>
              </li>
              <li>
                <Link href="/services/ceramic-coating" className="hover:text-primary">
                  Ceramic Coating
                </Link>
              </li>
              <li>
                <Link href="/services/paint-correction" className="hover:text-primary">
                  Paint Correction
                </Link>
              </li>
              <li>
                <Link href="/services/interior-deep-cleansing" className="hover:text-primary">
                  Interior Detailing
                </Link>
              </li>
              <li>
                <Link href="/services/headlight-restoration" className="hover:text-primary">
                  Headlight Restoration
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-foreground">Service Areas</h3>
            <p className="mb-2 text-sm text-muted-foreground">Proudly serving San Antonio and surrounding areas:</p>
            <ul className="grid grid-cols-2 gap-1 text-sm text-muted-foreground">
              {SERVICE_AREAS.map((area) => (
                <li key={area} className="text-xs">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} One Detail At A Time LLC. All rights reserved.
            </p>
            {/* TODO: Add social media links before production launch
                See COMPREHENSIVE_REVIEW.md Pre-Launch Checklist
                Example:
                <div className="flex gap-4">
                  <a href="https://facebook.com/YOUR_PAGE" aria-label="Facebook">FB</a>
                  <a href="https://instagram.com/YOUR_PAGE" aria-label="Instagram">IG</a>
                </div>
            */}
            <p className="text-center text-sm text-muted-foreground">
              IDA Certified | Serving San Antonio since {BUSINESS_INFO.established}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
