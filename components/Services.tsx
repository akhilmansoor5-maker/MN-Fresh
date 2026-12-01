import Image from "next/image"
import { WholesaleInquiryButton } from "@/components/InquiryProvider"
import { IMAGES, assetPath } from "@/lib/constants"
import { buildWhatsAppUrl, homeDeliveryMessage } from "@/lib/whatsapp"

const WHOLESALE_POINTS = [
  "Hotels and Restaurants",
  "Catering Businesses",
  "Retail Seafood Stores",
  "Wholesale Buyers",
  "Bulk Supply Requirements",
  "Custom Cutting Requirements",
  "Logistics Coordination",
]

const RETAIL_POINTS = [
  "Fresh Seafood Selection",
  "Cleaning and Cutting",
  "Customized Portions",
  "Home Delivery Enquiries",
  "Easy WhatsApp Ordering",
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-foam" aria-labelledby="services-heading">
      <div className="shell py-16 sm:py-20">
        <h2 id="services-heading" className="max-w-2xl font-display text-4xl font-extrabold tracking-[-0.03em] text-navy sm:text-5xl">
          Wholesale for business. Fresh fish for home.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          A fresh fish supplier in Kochi for home kitchens, and a wholesale partner for hotels,
          restaurants and retailers.
        </p>
      </div>

      <div className="grid lg:grid-cols-2">
        <article className="relative min-h-[640px] overflow-hidden text-white">
          <Image
            src={assetPath(IMAGES.wholesale)}
            alt="Tuna laid out at the Fort Kochi fish landing while buyers gather along the harbour"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="img-zoom object-cover object-[center_60%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,25,47,0.2)_0%,rgba(10,25,47,0.72)_42%,rgba(10,25,47,0.94)_100%)]" />
          <div className="relative flex min-h-[640px] flex-col justify-end p-6 sm:p-10 lg:p-12">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-cyan">WHOLESALE</p>
            <h3 className="mt-3 max-w-md font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              Reliable Seafood Supply For Your Business.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white sm:text-base">
              From restaurants and hotels to caterers and seafood retailers, MN FRESH FISH
              supports business requirements with fresh seafood sourcing and bulk supply
              enquiries.
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {WHOLESALE_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-white">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-cyan" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85">
              Air and railway cargo, all-India supply and export enquiries are taken up
              according to the destination and available logistics.
            </p>
            <WholesaleInquiryButton className="btn btn-primary mt-8 self-start">
              Request Wholesale Pricing
            </WholesaleInquiryButton>
          </div>
        </article>

        <article className="relative min-h-[640px] overflow-hidden text-white">
          <Image
            src={assetPath(IMAGES.retail)}
            alt="Raw prawns on ice with lemon, prepared for a home kitchen"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="img-zoom object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,32,51,0.15)_0%,rgba(0,90,140,0.45)_38%,rgba(10,25,47,0.92)_100%)]" />
          <div className="relative flex min-h-[640px] flex-col justify-end p-6 sm:p-10 lg:p-12">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-cyan">FOR HOME</p>
            <h3 className="mt-3 max-w-md font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              Fresh Fish. Cleaned. Cut. Ready For Your Kitchen.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white sm:text-base">
              Enjoy fresh seafood without the cleaning hassle. Explore our seafood selection
              and contact us through WhatsApp for ordering and delivery enquiries in Kochi.
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {RETAIL_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-white">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-cyan" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <a
              href={buildWhatsAppUrl(homeDeliveryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8 self-start"
            >
              Order For Home
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
