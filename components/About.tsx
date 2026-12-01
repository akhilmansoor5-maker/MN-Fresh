import Image from "next/image"
import { IMAGES, assetPath } from "@/lib/constants"

const HIGHLIGHTS = [
  {
    number: "01",
    title: "Wholesale & Retail Supply",
    text: "Household orders and bulk supply for hotels, retailers and other buyers.",
  },
  {
    number: "02",
    title: "Cleaning & Customized Cutting",
    text: "Preparation based on how you plan to cook, plate or portion the fish.",
  },
  {
    number: "03",
    title: "Seafood Sourcing & Distribution",
    text: "Sourced through coastal connections around Kochi and nearby harbours.",
  },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white">
      <div className="shell grid items-center gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="group relative aspect-[4/5] overflow-hidden bg-foam sm:aspect-[5/4] lg:col-span-7 lg:aspect-[4/5]">
          <Image
            src={assetPath(IMAGES.about)}
            alt="Fish sellers with the day’s catch displayed on ice at a stall in Kochi"
            fill
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="img-zoom object-cover"
          />
        </div>

        <div className="lg:col-span-5">
          <p className="text-[12px] font-semibold tracking-[0.2em] text-ocean sm:text-[13px]">
            THE COMPANY
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-navy sm:text-5xl">
            More Than Just Fresh Fish.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink sm:text-lg">
            At MN FRESH FISH, we connect fresh seafood sourcing with the needs of modern
            consumers and businesses. Whether you&apos;re preparing a family meal or managing a
            restaurant, we make seafood sourcing easier through our wholesale and retail supply
            services.
          </p>

          <ol className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
            {HIGHLIGHTS.map((item) => (
              <li key={item.number} className="grid grid-cols-[auto_1fr] gap-4 py-5">
                <span className="font-display text-sm font-bold tracking-[0.16em] text-ocean">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <a href="#contact" className="btn btn-ocean mt-8">
            Contact MN FRESH FISH
          </a>
        </div>
      </div>
    </section>
  )
}
