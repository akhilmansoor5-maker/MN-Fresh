import Image from "next/image"
import { MapPin } from "lucide-react"
import { IMAGES, assetPath } from "@/lib/constants"
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/whatsapp"

const TRUST_POINTS = [
  "Fresh Seafood Sourcing",
  "Cleaning & Cutting Available",
  "Wholesale & Retail Supply",
]

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] scroll-mt-24 bg-navy text-white">
      <Image
        src={assetPath(IMAGES.hero)}
        alt="Fresh fish, prawns, crab and shellfish arranged on crushed ice"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,25,47,0.55)_0%,rgba(10,25,47,0.78)_42%,rgba(10,25,47,0.92)_100%)] lg:bg-[linear-gradient(90deg,rgba(10,25,47,0.94)_0%,rgba(10,25,47,0.78)_46%,rgba(10,25,47,0.28)_100%)]" />

      <div className="shell relative flex min-h-[100dvh] flex-col justify-end pb-8 pt-28 sm:pb-12 sm:pt-32">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.22em] text-cyan sm:text-[13px]">
            <span className="h-px w-8 shrink-0 bg-cyan" aria-hidden="true" />
            FRESH FROM THE COAST OF KERALA
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-white sm:text-[13px]">
            <MapPin aria-hidden="true" className="h-4 w-4 text-cyan" />
            BASED IN KOCHI, KERALA
          </p>
          <h1 className="mt-4 font-display text-[2.35rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:mt-5 sm:text-6xl lg:text-[4.75rem]">
            <span className="block">From the ocean</span>
            <span className="block">to your table.</span>
            <span className="mt-3 block text-[1.65rem] font-semibold text-white/92 sm:text-4xl lg:text-5xl">
              Freshness you can trust.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white sm:mt-6 sm:text-lg">
            Your trusted seafood sourcing partner in Kochi. From fresh daily catches and
            hygienically cleaned fish for your home to dependable bulk seafood supply for
            businesses.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <a
              href={buildWhatsAppUrl(generalEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Order Fresh Fish
            </a>
            <a href="#services" className="btn btn-line">
              Explore Wholesale Supply
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-5 sm:mt-14">
          <ul className="flex flex-col gap-2 text-sm text-white sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-cyan" aria-hidden="true" />
                  {point}
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
