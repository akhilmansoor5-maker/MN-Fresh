import Image from "next/image"
import { IMAGES, SOURCING_LOCATIONS, assetPath } from "@/lib/constants"

const STEPS = [
  {
    number: "01",
    title: "Seafood Sourcing",
    text: "Sourcing seafood through coastal networks and available catches.",
  },
  {
    number: "02",
    title: "Preparation",
    text: "Cleaning, cutting and packing based on customer requirements.",
  },
  {
    number: "03",
    title: "Delivery & Dispatch",
    text: "Local delivery coordination and transportation enquiries for other destinations.",
  },
]

export function Sourcing() {
  return (
    <section id="sourcing" className="scroll-mt-24 bg-white" aria-labelledby="sourcing-heading">
      <div className="shell py-20 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-ocean sm:text-[13px]">
              COASTAL NETWORK
            </p>
            <h2
              id="sourcing-heading"
              className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-navy sm:text-5xl"
            >
              Rooted In Kerala&apos;s Coastal Seafood Network.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted lg:col-span-5 sm:text-lg">
            With sourcing and operational connections around Kochi and nearby coastal locations,
            MN FRESH FISH serves different seafood requirements through its sourcing and
            distribution network.
          </p>
        </div>

        <figure className="mt-10">
          <div className="relative aspect-[16/10] overflow-hidden bg-navy sm:aspect-[16/7]">
            <Image
              src={assetPath(IMAGES.sourcing)}
              alt="Fishing boats moored along a Kerala harbour"
              fill
              sizes="(min-width: 1024px) 76rem, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted">
            Fishing boats at a Kerala harbour. MN FRESH FISH works through coastal sourcing
            connections around Kochi.
          </figcaption>
        </figure>

        <ul className="mt-8 grid grid-cols-2 gap-px bg-navy/10 sm:grid-cols-4">
          {SOURCING_LOCATIONS.map((place, index) => (
            <li key={place} className="bg-white px-4 py-6 sm:px-6 sm:py-8">
              <span className="font-display text-xs font-bold tracking-[0.18em] text-ocean">
                0{index + 1}
              </span>
              <p className="mt-3 font-display text-2xl font-bold tracking-tight text-navy sm:text-[1.7rem]">
                {place}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <h3 className="font-display text-2xl font-bold tracking-tight text-navy">
            How an order moves
          </h3>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <li
                key={step.number}
                className="relative border-t border-navy/15 pt-6 md:pr-8"
              >
                <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 bg-cyan" aria-hidden="true" />
                <p className="font-display text-sm font-bold tracking-[0.18em] text-ocean">
                  STEP {step.number}
                </p>
                <h4 className="mt-3 font-display text-xl font-bold text-navy">{step.title}</h4>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
