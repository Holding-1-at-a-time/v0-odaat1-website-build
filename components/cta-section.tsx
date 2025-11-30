import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"
import { BUSINESS_INFO } from "@/lib/constants"

interface CTASectionProps {
  title?: string
  description?: string
}

export function CTASection({
  title = "Ready to Transform Your Vehicle?",
  description = "Book your appointment today and experience the One Detail At A Time difference. Professional service, exceptional results.",
}: CTASectionProps) {
  return (
    <section className="bg-primary py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl">{title}</h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">{description}</p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" variant="secondary" className="min-w-[200px]" asChild>
            <Link href="/booking">Book Appointment</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="min-w-[200px] border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            asChild
          >
            <a href={`tel:${BUSINESS_INFO.phone.replace(/[^0-9]/g, "")}`}>
              <Phone className="mr-2 h-4 w-4" />
              {BUSINESS_INFO.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
