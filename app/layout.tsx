import type { Metadata, Viewport } from "next"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"
import { InquiryProvider } from "@/components/InquiryProvider"
import { BUSINESS, IMAGES, SITE_URL } from "@/lib/constants"
import "./globals.css"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const title = "MN FRESH FISH | Fresh Fish Wholesale & Retail Supplier in Kochi"
const description =
  "Looking for fresh seafood in Kochi? MN FRESH FISH offers wholesale and retail seafood supply, cleaned fish and customized cutting for homes, hotels and businesses."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | MN FRESH FISH",
  },
  description,
  applicationName: BUSINESS.name,
  keywords: [
    "fresh fish supplier in Kochi",
    "seafood supplier in Kochi",
    "fish wholesale supplier Kochi",
    "fresh fish delivery Kochi",
    "wholesale fish supplier Kerala",
    "seafood distributor Kochi",
    "fish supplier for hotels in Kochi",
    "fresh prawns Kochi",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: BUSINESS.name,
    title,
    description,
    images: [
      {
        url: IMAGES.hero,
        alt: "Fresh fish, prawns, crab and shellfish arranged on crushed ice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [IMAGES.hero],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: "#0A192F",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <InquiryProvider>{children}</InquiryProvider>
      </body>
    </html>
  )
}
