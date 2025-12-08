interface ProcessStep {
  step: number
  title: string
  description: string
}

interface ProcessTimelineProps {
  steps: ProcessStep[]
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">Our Proven Detailing Process</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We follow a meticulous process to ensure your vehicle looks showroom perfect
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col h-full rounded-xl border bg-card p-8 shadow-sm hover:shadow-lg transition-shadow">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                  {step.step}
                </div>
                <h3 className="mb-3 text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
              {index < steps.length - 1 && (index + 1) % 3 !== 0 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30 z-0" />
              )}            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
