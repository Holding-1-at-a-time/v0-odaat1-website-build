import { Heart } from "lucide-react"

export function CharityMission() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary">
              <Heart className="h-5 w-5" />
              <span className="font-semibold">Detailing with Purpose</span>
            </div>

            <h2 className="text-4xl font-bold text-balance">Every Detail Makes a Difference</h2>

            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                At One Detail At A Time, we believe in giving back to the community that supports us. That's why{" "}
                <strong className="text-foreground">
                  10% of all our profits go directly to Junior Achievement of South Texas
                </strong>
                , a local children's charity dedicated to inspiring and preparing young people for success.
              </p>

              <p>
                When you choose our services, you're not just getting exceptional auto detailing—you're helping shape
                the future of children in San Antonio. Together, we're making our community stronger, one detail at a
                time.
              </p>
            </div>

            <div className="rounded-xl border bg-card p-6">
              <h3 className="mb-3 font-semibold text-lg">Junior Achievement of South Texas</h3>
              <p className="text-sm text-muted-foreground">
                Junior Achievement empowers young people to own their economic success through programs focused on work
                readiness, entrepreneurship, and financial literacy. Our partnership helps provide these essential life
                skills to local students.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl">
              <img
                src="/children-learning-business-skills-junior-achieveme.jpg"
                alt="Junior Achievement of South Texas - Children learning business skills"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-xl p-6 shadow-xl">
              <p className="text-sm font-semibold mb-1">Community Impact</p>
              <p className="text-3xl font-bold">10% of Profits</p>
              <p className="text-sm opacity-90">to Local Children's Education</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
