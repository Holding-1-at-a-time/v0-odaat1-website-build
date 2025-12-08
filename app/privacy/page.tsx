import type { Metadata } from "next"
import { BUSINESS_NAP } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Privacy Policy | One Detail At A Time LLC",
  description:
    "Privacy policy and data handling practices for One Detail At A Time auto detailing services in San Antonio, TX.",
}

export default function PrivacyPage() {
  return (
    <div className="container max-w-4xl py-20">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

      <div className="prose prose-invert max-w-none space-y-6">
        <p className="text-muted-foreground">
          <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Information We Collect</h2>
          <p>
            When you submit a quote request or booking through our website, we collect the following personal
            information:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Phone Number</li>
            <li>Vehicle Type and Details</li>
            <li>Service Preferences and Notes</li>
            <li>Location/Neighborhood (optional)</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">How We Use Your Information</h2>
          <p>We use your personal information to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Contact you to schedule and confirm appointments</li>
            <li>Provide quotes and service information</li>
            <li>Send appointment reminders and service updates</li>
            <li>Improve our services and customer experience</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Data Security</h2>
          <p>
            We implement appropriate technical and organizational security measures to protect your personal information
            against unauthorized access, alteration, disclosure, or destruction. Your data is stored securely using
            industry-standard encryption and access controls.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Data Retention</h2>
          <p>
            We retain your personal information for as long as necessary to provide our services and comply with legal
            obligations. You may request deletion of your data at any time by contacting us.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access your personal information</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Opt-out of marketing communications</li>
            <li>File a complaint with relevant authorities</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Third-Party Disclosure</h2>
          <p>
            We do not sell, trade, or transfer your personal information to third parties except as required to provide
            our services (e.g., payment processing) or as required by law.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Contact Us</h2>
          <p>For questions about this privacy policy or to exercise your privacy rights, contact us at:</p>
          <address className="not-italic">
            <strong>{BUSINESS_NAP.name}</strong>
            <br />
            {BUSINESS_NAP.address}
            <br />
            Phone:{" "}
            <a href={`tel:${BUSINESS_NAP.phone}`} className="text-primary hover:underline">
              {BUSINESS_NAP.phone}
            </a>
            <br />
            Email:{" "}
            <a href={`mailto:${BUSINESS_NAP.email}`} className="text-primary hover:underline">
              {BUSINESS_NAP.email}
            </a>
          </address>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify you of any changes by posting the new
            policy on this page with an updated "Last Updated" date.
          </p>
        </section>
      </div>
    </div>
  )
}
