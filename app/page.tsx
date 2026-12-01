import { About } from "@/components/About"
import { B2BCTA } from "@/components/B2BCTA"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { InquiryForm } from "@/components/InquiryForm"
import { Navbar } from "@/components/Navbar"
import { SeafoodCatalog } from "@/components/SeafoodCatalog"
import { Services } from "@/components/Services"
import { Sourcing } from "@/components/Sourcing"
import { WhatsAppButton } from "@/components/WhatsAppButton"
import { WhyChooseUs } from "@/components/WhyChooseUs"
import { BUSINESS, IMAGES, SITE_URL } from "@/lib/constants"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SeafoodStore",
  name: BUSINESS.name,
  description:
    "Kochi-based seafood supplier for wholesale and retail customers, with cleaning, cutting and supply enquiries.",
  url: SITE_URL,
  telephone: BUSINESS.phoneTel,
  image: `${SITE_URL}${IMAGES.hero}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kochi",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: ["Kochi", "Kerala"],
  sameAs: [BUSINESS.instagramUrl],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <SeafoodCatalog />
        <WhyChooseUs />
        <Sourcing />
        <B2BCTA />
        <InquiryForm />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
