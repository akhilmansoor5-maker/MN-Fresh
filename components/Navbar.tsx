"use client"

import { Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Logo } from "@/components/Logo"
import { BUSINESS, NAV_LINKS } from "@/lib/constants"
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/whatsapp"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("#home")
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstItemRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.href.slice(1))).filter(
      (section): section is HTMLElement => section !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(`#${visible.target.id}`)
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.15, 0.4] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    firstItemRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  const closeMenu = () => {
    setOpen(false)
    menuButtonRef.current?.focus()
  }

  const orderUrl = buildWhatsAppUrl(generalEnquiryMessage())
  const barTone = scrolled || open ? "dark" : "light"

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-navy/10 bg-white/95 text-navy backdrop-blur-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#home" className="inline-flex min-h-11 shrink-0 items-center" aria-label="MN FRESH FISH, home">
          <Logo tone={barTone} />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className={`text-sm font-medium tracking-wide transition-colors ${
                scrolled
                  ? active === link.href
                    ? "text-ocean"
                    : "text-ink/80 hover:text-navy"
                  : active === link.href
                    ? "text-cyan"
                    : "text-white/88 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Order Fresh Fish
            </a>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center lg:hidden ${
              barTone === "light" ? "text-white" : "text-navy"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-navy/10 bg-white lg:hidden"
      >
        <div className="shell flex flex-col gap-2 py-5">
          <a
            ref={firstItemRef}
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full"
            onClick={() => setOpen(false)}
          >
            Order Fresh Fish
          </a>
          <p className="px-1 pb-2 text-sm text-muted">
            WhatsApp {BUSINESS.phoneDisplay}
          </p>
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
                className="flex min-h-12 items-center border-b border-navy/10 text-base font-semibold text-navy"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
