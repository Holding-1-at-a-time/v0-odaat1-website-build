import type { Metadata } from "next"
import Link from "next/link"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { ArrowLeft } from "lucide-react"

export const metadata: Metadata = {
  title: "Swirl Mark Removal San Antonio | Professional Paint Correction",
  description:
    "Expert swirl mark removal and correction in San Antonio. Learn what causes swirls and how professional correction permanently removes them. IDA certified detailers.",
  keywords: [
    "swirl mark removal san antonio",
    "spider web marks removal",
    "paint swirl correction stone oak",
    "remove swirls from car paint",
  ],
}

export default function SwirlRemovalPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: "Services", href: "/services" },
              { label: "Paint Correction", href: "/services/paint-correction" },
              { label: "Swirl Mark Removal" },
            ]}
          />
          <Link
            href="/services/paint-correction"
            className="mb-6 inline-flex items-center text-sm text-primary hover:underline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Paint Correction
          </Link>
          <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">Swirl Mark Removal San Antonio</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Professional correction to eliminate spider webbing and restore perfect paint clarity.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Swirl marks, also called spider webbing, are fine scratches in your vehicle's clear coat that become
              visible under direct light. These circular patterns are one of the most common paint defects and can make
              even a clean vehicle look dull and poorly maintained.
            </p>

            <h2 className="pt-6 text-2xl font-bold text-foreground">What Causes Swirl Marks?</h2>

            <p>
              Contrary to popular belief, swirl marks aren't caused by circular washing motions—they're caused by
              washing with contaminated wash media or improper drying techniques. Automated car washes are notorious for
              creating swirls because their brushes trap dirt and debris that scratch paint with every pass.
            </p>

            <p>Common causes include:</p>

            <ul className="list-inside list-disc space-y-2 pl-4">
              <li>Automated car washes with brush systems</li>
              <li>Using dirty wash mitts or sponges</li>
              <li>Drying with abrasive towels or chamois</li>
              <li>Improper buffing technique or equipment</li>
              <li>Washing without proper lubrication</li>
              <li>Using one bucket instead of two-bucket method</li>
            </ul>

            <h2 className="pt-6 text-2xl font-bold text-foreground">Professional Swirl Removal Process</h2>

            <p>
              Swirl marks can't be filled or hidden—they must be removed through paint correction. This involves
              carefully leveling the clear coat using machine polishing with progressively finer compounds and polishes.
            </p>

            <p>
              Our process begins with paint thickness measurement to ensure sufficient clear coat for safe correction.
              We then use a multi-stage approach: cutting compound removes the deeper scratches, followed by polishing
              compound to refine the surface, and finally finishing polish to achieve maximum gloss and clarity.
            </p>

            <p>
              The result is paint that looks as perfect as the day it left the factory—no swirls, no haze, just deep,
              mirror-like reflection.
            </p>

            <h2 className="pt-6 text-2xl font-bold text-foreground">Preventing Future Swirl Marks</h2>

            <p>
              After investing in professional swirl removal, prevention is key. Avoid automated car washes and use
              proper hand washing technique with the two-bucket method. Always use clean, soft microfiber towels for
              drying, and never wipe your vehicle with a dry towel.
            </p>

            <p>
              Following paint correction, we recommend applying ceramic coating or paint sealant. These protective
              layers not only shield your paint from UV damage and contaminants but also make the surface harder and
              more resistant to swirl marks from future washing.
            </p>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold text-foreground">Related Topics</h3>
              <div className="space-y-2">
                <Link href="/services/paint-correction/scratch-repair" className="block text-primary hover:underline">
                  Scratch Repair & Removal →
                </Link>
                <Link
                  href="/services/paint-correction/multi-stage-correction"
                  className="block text-primary hover:underline"
                >
                  Multi-Stage Paint Correction →
                </Link>
                <Link href="/services/ceramic-coating" className="block text-primary hover:underline">
                  Ceramic Coating Protection →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Eliminate Swirl Marks Permanently"
        description="Restore your vehicle's paint to flawless condition. Contact us today for professional swirl removal and paint correction in San Antonio."
      />
    </div>
  )
}
