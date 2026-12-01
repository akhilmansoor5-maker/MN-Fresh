import { Logo } from "@/components/Logo"
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/WhatsAppIcon"
import { BUSINESS, NAV_LINKS, PHOTO_CREDITS } from "@/lib/constants"
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/whatsapp"

const SERVICE_LINKS = [
  { href: "#services", label: "Wholesale supply" },
  { href: "#services", label: "Home and retail" },
  { href: "#seafood", label: "Seafood selection" },
  { href: "#inquiry", label: "Send an enquiry" },
]

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
            MN FRESH FISH is a Kochi-based seafood supply business serving wholesale and retail
            customers with fresh seafood sourcing, customized preparation and supply solutions.
          </p>
          <a
            href={buildWhatsAppUrl(generalEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-6"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Order Fresh Fish
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="text-[12px] font-semibold tracking-[0.18em] text-cyan">EXPLORE</p>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="inline-flex min-h-11 items-center text-sm text-white/85 hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-3">
          <p className="text-[12px] font-semibold tracking-[0.18em] text-cyan">SERVICES</p>
          <ul className="mt-4 space-y-2">
            {SERVICE_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="inline-flex min-h-11 items-center text-sm text-white/85 hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="text-[12px] font-semibold tracking-[0.18em] text-cyan">CONTACT</p>
          <ul className="mt-4 space-y-2 text-sm text-white/85">
            <li>
              <a href={`tel:${BUSINESS.phoneTel}`} className="inline-flex min-h-11 items-center hover:text-white">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
                {BUSINESS.instagramHandle}
              </a>
            </li>
            <li className="inline-flex min-h-11 items-center gap-2">
              <FacebookIcon className="h-4 w-4" />
              Facebook · {BUSINESS.facebookName}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-4 py-6 pb-24 text-xs leading-relaxed text-white/55 sm:pb-8">
          <p>© 2026 MN FRESH FISH. All Rights Reserved.</p>
          <p>
            Photographs:{" "}
            {PHOTO_CREDITS.map((credit, index) => (
              <span key={credit.href}>
                {index > 0 ? " · " : null}
                <a
                  href={credit.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-white"
                >
                  {credit.label} by {credit.author}
                </a>{" "}
                ({credit.license})
              </span>
            ))}
            . Additional seafood photography via Pexels and Unsplash.
          </p>
        </div>
      </div>
    </footer>
  )
}
