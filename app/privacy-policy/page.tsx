import type { Metadata } from "next"
import { BUSINESS_INFO } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Privacy Policy | One Detail At A Time LLC",
  description: "Our privacy policy explains how we collect, use, and protect your personal information.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="container max-w-4xl py-12">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

      <div className="prose prose-invert max-w-none space-y-6">
        <p className="text-muted-foreground">Last Updated: {new Date().toLocaleDateString()}</p>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">1. Information We Collect</h2>
          <p>When you submit a quote request or book a service, we collect the following personal information:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Full name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Vehicle information</li>
            <li>Service location/address</li>
            <li>Any additional details you provide in your message</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">2. How We Use Your Information</h2>
          <p>We use your personal information to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Respond to your quote requests and service inquiries</li>
            <li>Schedule and confirm appointments</li>
            <li>Provide our auto detailing services</li>
            <li>Send appointment reminders and follow-up communications</li>
            <li>Improve our services and customer experience</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">3. Data Protection</h2>
          <p>
            We implement industry-standard security measures to protect your personal information from unauthorized
            access, disclosure, alteration, or destruction. Your data is stored securely and is only accessible to
            authorized personnel who need it to provide our services.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">4. Information Sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties. We may share your information
            only in the following circumstances:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>With service providers who assist in our business operations (e.g., payment processing)</li>
            <li>When required by law or to protect our legal rights</li>
            <li>With your explicit consent</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">5. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Opt-out of marketing communications</li>
            <li>Withdraw consent at any time</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">6. Cookies and Tracking</h2>
          <p>
            Our website may use cookies and similar tracking technologies to enhance your browsing experience and
            analyze site usage. You can control cookie settings through your browser preferences.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">7. Data Retention</h2>
          <p>
            We retain your personal information for as long as necessary to provide our services and comply with legal
            obligations. You may request deletion of your data at any time.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">8. Children's Privacy</h2>
          <p>
            Our services are not directed to individuals under the age of 18. We do not knowingly collect personal
            information from children.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">9. Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. We will notify you of any material changes by posting
            the new policy on this page and updating the "Last Updated" date.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">10. Contact Us</h2>
          <p>
            If you have any questions about this privacy policy or how we handle your personal information, please
            contact us:
          </p>
          <div className="bg-card p-6 rounded-lg border">
            <p>
              <strong>{BUSINESS_INFO.name}</strong>
            </p>
            <p>{BUSINESS_INFO.address}</p>
            <p>
              Phone:{" "}
              <a href={`tel:${BUSINESS_INFO.phone.replace(/\D/g, "")}`} className="text-primary hover:underline">
                {BUSINESS_INFO.phone}
              </a>
            </p>
            <p>
              Email:{" "}
              <a href={`mailto:${BUSINESS_INFO.email}`} className="text-primary hover:underline">
                {BUSINESS_INFO.email}
              </a>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
