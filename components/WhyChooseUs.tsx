import { Fish, Scissors, Store, Truck, type LucideIcon } from "lucide-react"

const FEATURES: {
  icon: LucideIcon
  number: string
  title: string
  text: string
}[] = [
  {
    icon: Fish,
    number: "01",
    title: "Fresh Seafood Sourcing",
    text: "Seafood sourced through coastal fishing and sourcing networks.",
  },
  {
    icon: Scissors,
    number: "02",
    title: "Cleaning & Cutting",
    text: "Convenient preparation options based on customer requirements.",
  },
  {
    icon: Store,
    number: "03",
    title: "Wholesale & Retail",
    text: "Serving both individual households and commercial seafood buyers.",
  },
  {
    icon: Truck,
    number: "04",
    title: "Supply & Logistics",
    text: "Coordinating seafood supply and transportation requirements.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-foam" aria-labelledby="why-heading">
      <div className="shell py-20 lg:py-28">
        <h2
          id="why-heading"
          className="max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-navy sm:text-5xl"
        >
          Seafood Sourcing Made Simpler.
        </h2>
        <ol className="mt-12 grid gap-px bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <li key={feature.number} className="bg-foam px-6 py-8 sm:px-7 sm:py-10">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold tracking-[0.18em] text-ocean">
                    {feature.number}
                  </span>
                  <Icon aria-hidden="true" className="h-5 w-5 text-ocean" strokeWidth={1.5} />
                </div>
                <h3 className="mt-8 font-display text-xl font-bold tracking-tight text-navy">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{feature.text}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
