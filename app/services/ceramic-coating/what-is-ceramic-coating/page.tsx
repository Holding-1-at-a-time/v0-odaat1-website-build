import type { Metadata } from "next"
import Link from "next/link"
import { CTASection } from "@/components/cta-section"
import { Breadcrumb } from "@/components/breadcrumb"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "What is Ceramic Coating? Complete Guide | San Antonio Auto Detailing",
  description:
    "Learn what ceramic coating is, how it works, and why it's the best paint protection. Expert explanation from One Detail At A Time LLC in San Antonio, TX.",
  keywords: [
    "what is ceramic coating",
    "ceramic coating explained",
    "nano ceramic technology",
    "paint protection san antonio",
  ],
}

export default function WhatIsCeramicCoatingPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-b from-background to-card py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: "Services", href: "/services" },
              { label: "Ceramic Coating", href: "/services/ceramic-coating" },
              { label: "What is Ceramic Coating?" },
            ]}
          />
          <Link
            href="/services/ceramic-coating"
            className="mb-6 inline-flex items-center text-sm text-primary hover:underline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Ceramic Coating
          </Link>
          <h1 className="mb-4 text-4xl font-bold text-balance md:text-5xl">What is Ceramic Coating?</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Understanding nano-ceramic technology and how it protects your vehicle's paint.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Ceramic coating, also known as nano-ceramic coating, is a liquid polymer that chemically bonds with your
              vehicle's factory paint, creating a permanent layer of protection. Unlike traditional wax or sealant that
              sits on top of the paint, ceramic coating forms a semi-permanent bond at the molecular level.
            </p>

            <h2 className="pt-6 text-2xl font-bold text-foreground">How Ceramic Coating Works</h2>

            <p>
              The magic of ceramic coating lies in its nano-technology. When applied, the liquid ceramic (typically
              silicon dioxide or SiO2) fills in the microscopic pores and imperfections in your paint's clear coat. As
              it cures, it creates an additional protective layer that's incredibly hard, smooth, and hydrophobic.
            </p>

            <p>
              This protective layer is measured in microns but provides years of protection against environmental
              contaminants, UV rays, minor scratches, and chemical stains. The hydrophobic properties mean water and
              dirt can't easily adhere to the surface, making your vehicle much easier to clean and maintain.
            </p>

            <h2 className="pt-6 text-2xl font-bold text-foreground">Key Properties of Ceramic Coating</h2>

            <Card>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {[
                    "Hardness: Rated 9H on the pencil hardness scale, providing excellent scratch resistance",
                    "Hydrophobic: Water contact angle of 110°+ causes water to bead and roll off",
                    "UV Protection: Blocks harmful UV rays that cause oxidation and fading",
                    "Chemical Resistance: Protects against acid rain, bird droppings, and tree sap",
                    "Thermal Resistance: Withstands high temperatures without degrading",
                    "Optical Clarity: Enhances paint depth and gloss with crystal-clear finish",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <h2 className="pt-6 text-2xl font-bold text-foreground">Professional vs Consumer Ceramic Coatings</h2>

            <p>
              Not all ceramic coatings are created equal. Consumer-grade products available at auto parts stores contain
              lower concentrations of SiO2 (typically 30-50%) and lack the durability of professional-grade coatings
              (70-90% SiO2 concentration).
            </p>

            <p>
              Professional ceramic coatings also require proper paint preparation, including paint correction to remove
              imperfections. Consumer products applied over scratched or swirled paint simply lock in those defects.
              Professional application ensures your paint is in perfect condition before the coating is applied,
              maximizing both appearance and protection.
            </p>

            <h2 className="pt-6 text-2xl font-bold text-foreground">Why Ceramic Coating for San Antonio?</h2>

            <p>
              San Antonio's climate makes ceramic coating particularly valuable. Our intense UV radiation accelerates
              paint oxidation—ceramic coating's UV protection prevents this degradation. High temperatures and frequent
              temperature fluctuations can also damage paint, but ceramic coating's thermal stability provides
              consistent protection year-round.
            </p>

            <p>
              The hydrophobic properties are especially beneficial during occasional heavy rains and during car washing.
              Dirt and contaminants can't bond as easily to the slick surface, making maintenance much simpler and
              reducing the risk of scratches during washing.
            </p>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="mb-4 text-xl font-semibold text-foreground">Related Topics</h3>
              <div className="space-y-2">
                <Link href="/services/ceramic-coating/ceramic-vs-wax" className="block text-primary hover:underline">
                  Ceramic Coating vs Wax →
                </Link>
                <Link
                  href="/services/ceramic-coating/application-process"
                  className="block text-primary hover:underline"
                >
                  Professional Application Process →
                </Link>
                <Link href="/services/ceramic-coating/longevity" className="block text-primary hover:underline">
                  How Long Does Ceramic Coating Last? →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Protect Your Vehicle with Ceramic Coating"
        description="Experience the ultimate in paint protection. Contact us today for a consultation on professional ceramic coating installation."
      />
    </div>
  )
}
