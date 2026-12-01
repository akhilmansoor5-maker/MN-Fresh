import { WholesaleInquiryButton } from "@/components/InquiryProvider"
import { buildWhatsAppUrl, wholesaleEnquiryMessage } from "@/lib/whatsapp"

export function B2BCTA() {
  return (
    <section className="bg-navy text-white" aria-labelledby="b2b-heading">
      <div className="shell grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="lg:col-span-8">
          <p className="text-[12px] font-semibold tracking-[0.2em] text-cyan sm:text-[13px]">
            FOR HOTELS, KITCHENS AND RETAILERS
          </p>
          <h2
            id="b2b-heading"
            className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          >
            Looking For A Dependable Seafood Supply Partner?
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Whether you manage a hotel, restaurant, catering company or seafood retail business,
            let&apos;s discuss your seafood sourcing requirements.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
          <WholesaleInquiryButton className="btn btn-primary">
            Discuss Your Requirements
          </WholesaleInquiryButton>
          <a
            href={buildWhatsAppUrl(wholesaleEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  )
}
