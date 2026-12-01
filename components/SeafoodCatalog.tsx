"use client"

import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { useMemo, useState } from "react"
import { SEAFOOD_FILTERS, SEAFOOD_PRODUCTS, type SeafoodFilter } from "@/lib/products"
import { assetPath } from "@/lib/constants"
import { buildWhatsAppUrl, productEnquiryMessage } from "@/lib/whatsapp"

export function SeafoodCatalog() {
  const [filter, setFilter] = useState<SeafoodFilter>("All Seafood")

  const products = useMemo(
    () =>
      filter === "All Seafood"
        ? SEAFOOD_PRODUCTS
        : SEAFOOD_PRODUCTS.filter((product) => product.category === filter),
    [filter],
  )

  return (
    <section id="seafood" className="scroll-mt-24 bg-white" aria-labelledby="seafood-heading">
      <div className="shell py-20 lg:py-28">
        <div className="max-w-2xl">
          <h2
            id="seafood-heading"
            className="font-display text-4xl font-extrabold tracking-[-0.03em] text-navy sm:text-5xl"
          >
            Explore Our Seafood Selection
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Fresh catches and seafood selections for every kitchen.
          </p>
        </div>

        <div
          className="mt-8 flex gap-5 overflow-x-auto pb-1"
          role="group"
          aria-label="Filter seafood"
        >
          {SEAFOOD_FILTERS.map((item) => {
            const selected = filter === item
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(item)}
                className={`min-h-11 shrink-0 border-b-2 px-0.5 text-sm font-semibold tracking-wide transition-colors ${
                  selected
                    ? "border-ocean text-navy"
                    : "border-transparent text-muted hover:text-navy"
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {products.length} seafood {products.length === 1 ? "item" : "items"}
          {filter === "All Seafood" ? "" : ` in ${filter}`}.
        </p>

        <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id}>
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-foam">
                  <Image
                    src={assetPath(product.image)}
                    alt={product.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="img-zoom object-cover"
                  />
                </div>
                <p className="mt-4 text-[12px] font-semibold tracking-[0.18em] text-ocean">
                  {product.category.toUpperCase()}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-navy">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{product.description}</p>
                <p className="mt-3 text-sm font-medium text-ink">
                  {product.preparations.join(" · ")}
                </p>
                <a
                  href={buildWhatsAppUrl(productEnquiryMessage(product.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ocean transition-colors hover:text-navy"
                >
                  Enquire on WhatsApp
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-3xl border-t border-navy/10 pt-6 text-sm leading-relaxed text-muted">
          Product availability and pricing may vary depending on the daily catch. Contact us
          for current availability.
        </p>
      </div>
    </section>
  )
}
