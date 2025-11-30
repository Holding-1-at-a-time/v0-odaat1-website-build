import { Button } from "@/components/ui/button"
import { Calendar, Shield, Clock } from "lucide-react"
import Link from "next/link"

export function DepositCTA() {
  return (
    <section className="py-20">
      <div className="container">
        <div className="rounded-3xl bg-gradient-to-br from-primary/10 via-primary/5 to-background border-2 border-primary/20 p-12 text-center shadow-2xl">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold text-balance">Ready to Transform Your Vehicle?</h2>
            <p className="text-xl text-muted-foreground">
              Schedule your appointment today and experience the difference
            </p>

            <div className="grid md:grid-cols-3 gap-6 my-12">
              <div className="flex flex-col items-center gap-3">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold">Easy Scheduling</h3>
                <p className="text-sm text-muted-foreground">Book online or call us directly</p>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold">20% Deposit</h3>
                <p className="text-sm text-muted-foreground">Secure your slot with a small deposit</p>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold">Flexible Times</h3>
                <p className="text-sm text-muted-foreground">Tuesday-Sunday, 7 AM - 10 PM</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8">
                <Link href="/booking">Schedule Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                <a href="tel:+17262071007">Call (726) 207-1007</a>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              A 20% deposit is required to secure your appointment. Balance due upon service completion.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
