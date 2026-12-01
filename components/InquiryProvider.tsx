"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import type { ServiceType } from "@/lib/constants"

type InquiryPreset = {
  service: ServiceType
  token: number
}

type InquiryContextValue = {
  preset: InquiryPreset | null
  openWholesaleInquiry: () => void
}

const InquiryContext = createContext<InquiryContextValue | null>(null)

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [preset, setPreset] = useState<InquiryPreset | null>(null)

  const openWholesaleInquiry = useCallback(() => {
    setPreset({ service: "Wholesale Supply", token: Date.now() })
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById("inquiry")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    })
  }, [])

  const value = useMemo(
    () => ({ preset, openWholesaleInquiry }),
    [preset, openWholesaleInquiry],
  )

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>
}

export function useInquiry() {
  const context = useContext(InquiryContext)
  if (!context) {
    throw new Error("useInquiry must be used within InquiryProvider")
  }
  return context
}

export function WholesaleInquiryButton({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const { openWholesaleInquiry } = useInquiry()

  return (
    <button type="button" className={className} onClick={openWholesaleInquiry}>
      {children}
    </button>
  )
}
