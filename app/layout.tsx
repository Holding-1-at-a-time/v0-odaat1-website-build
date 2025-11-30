import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ConvexClientProvider } from "@/components/convex-client-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JsonLdSchema } from "@/components/json-ld-schema"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "One Detail At A Time | Professional Auto Detailing San Antonio",
    template: "%s | One Detail At A Time",
  },
  description:
    "Professional auto detailing services in San Antonio, TX. IDA certified with 28+ five-star reviews. Ceramic coating, paint correction, interior detailing. Serving Stone Oak, Alamo Heights & all San Antonio areas.",
  keywords: [
    "auto detailing San Antonio",
    "ceramic coating San Antonio",
    "paint correction San Antonio",
    "car detailing Stone Oak",
    "mobile detailing San Antonio",
    "interior car cleaning San Antonio",
    "IDA certified detailing",
    "professional car detailing Texas",
  ],
  authors: [{ name: "One Detail At A Time LLC" }],
  creator: "One Detail At A Time LLC",
  publisher: "One Detail At A Time LLC",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://odaat1.com"),
  alternates: {
    canonical: "https://odaat1.com",
  },
  openGraph: {
    title: "One Detail At A Time | Professional Auto Detailing San Antonio",
    description:
      "IDA certified auto detailing in San Antonio. 28+ five-star reviews. Ceramic coating, paint correction, interior detailing.",
    url: "https://odaat1.com",
    siteName: "One Detail At A Time",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "One Detail At A Time Auto Detailing San Antonio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "One Detail At A Time | Auto Detailing San Antonio",
    description: "Professional auto detailing services. IDA certified. 28+ five-star reviews.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
    generator: 'v0.app'
}

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <JsonLdSchema type="organization" />
      </head>
      <body className="font-sans antialiased">
        <ConvexClientProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ConvexClientProvider>
        <Analytics />
      </body>
    </html>
  )
}
