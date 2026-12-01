import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/WhatsAppIcon"
import { BUSINESS } from "@/lib/constants"
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/whatsapp"

export function Contact() {
  const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage())

  return (
    <section id="contact" className="scroll-mt-24 bg-white" aria-labelledby="contact-heading">
      <div className="shell grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5">
          <h2
            id="contact-heading"
            className="font-display text-4xl font-extrabold tracking-[-0.03em] text-navy sm:text-5xl"
          >
            Get In Touch With MN FRESH FISH
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            Call or message us about today&apos;s catch, cleaning, home delivery in Kochi, or a
            wholesale requirement.
          </p>
        </div>

        <address className="not-italic lg:col-span-7">
          <ul className="divide-y divide-navy/10 border-y border-navy/10">
            <li className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[12px] font-semibold tracking-[0.18em] text-muted">PHONE</span>
              <a href={`tel:${BUSINESS.phoneTel}`} className="text-lg font-semibold text-navy hover:text-ocean">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[12px] font-semibold tracking-[0.18em] text-muted">WHATSAPP</span>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ocean">
                <WhatsAppIcon className="h-4 w-4" />
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[12px] font-semibold tracking-[0.18em] text-muted">INSTAGRAM</span>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy hover:text-ocean"
              >
                <InstagramIcon className="h-4 w-4" />
                {BUSINESS.instagramHandle}
              </a>
            </li>
            <li className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[12px] font-semibold tracking-[0.18em] text-muted">FACEBOOK</span>
              <span className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy">
                <FacebookIcon className="h-4 w-4" />
                {BUSINESS.facebookName}
              </span>
            </li>
          </ul>
        </address>
      </div>
    </section>
  )
}
