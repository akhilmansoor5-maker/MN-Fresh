import { BUSINESS } from "@/lib/constants"

type LogoProps = {
  tone?: "light" | "dark"
}

export function Logo({ tone = "dark" }: LogoProps) {
  const onDark = tone === "light"

  return (
    <span className={`inline-flex items-center gap-2.5 ${onDark ? "text-white" : "text-navy"}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className="h-9 w-9 shrink-0"
      >
        <rect
          width="36"
          height="36"
          fill={onDark ? "rgba(255,255,255,0.08)" : "#0A192F"}
        />
        <path
          d="M5 16.5c3.4-4.2 6.6-4.2 10 0s6.6 4.2 10 0 6.6-4.2 10 0"
          fill="none"
          stroke="#00A8E8"
          strokeWidth="1.6"
        />
        <path
          d="M5 23c3.4-3.2 6.6-3.2 10 0s6.6 3.2 10 0 6.6-3.2 10 0"
          fill="none"
          stroke={onDark ? "#FFFFFF" : "#7DD3F5"}
          strokeWidth="1.4"
          opacity="0.85"
        />
      </svg>
      <span className="whitespace-nowrap font-display text-[13px] font-extrabold leading-none tracking-[0.12em] sm:text-sm">
        {BUSINESS.name}
      </span>
    </span>
  )
}
