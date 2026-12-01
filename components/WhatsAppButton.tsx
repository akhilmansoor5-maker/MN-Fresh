"use client"

import { useEffect, useState } from "react"
import { WhatsAppIcon } from "@/components/WhatsAppIcon"
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/whatsapp"

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById("home")
    if (!hero) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.intersectionRatio < 0.45)
      },
      { threshold: [0, 0.45, 1] },
    )

    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      href={buildWhatsAppUrl(generalEnquiryMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with MN FRESH FISH on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`whatsapp-fab fixed right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-[0_10px_28px_rgba(10,25,47,0.28)] transition-opacity duration-300 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
