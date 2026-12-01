import { IMAGES } from "@/lib/constants"

export const SEAFOOD_FILTERS = [
  "All Seafood",
  "Fish",
  "Prawns",
  "Shellfish",
  "Fillets",
] as const

export type SeafoodFilter = (typeof SEAFOOD_FILTERS)[number]
export type SeafoodCategory = Exclude<SeafoodFilter, "All Seafood">

export type SeafoodProduct = {
  id: string
  name: string
  description: string
  preparations: readonly string[]
  category: SeafoodCategory
  image: string
  alt: string
}

export const SEAFOOD_PRODUCTS: readonly SeafoodProduct[] = [
  {
    id: "white-pomfret",
    name: "White Pomfret",
    description:
      "A coastal favourite for home kitchens and for cooks who want steaks cut to order.",
    preparations: ["Whole Fish", "Steaks"],
    category: "Fish",
    image: IMAGES.pomfret,
    alt: "Pomfret arranged on crushed ice",
  },
  {
    id: "fresh-tuna",
    name: "Fresh Tuna",
    description:
      "Firm tuna supplied whole, as cubes, or as fillets, depending on the catch and your cut.",
    preparations: ["Whole", "Cubes", "Fillets"],
    category: "Fish",
    image: IMAGES.tuna,
    alt: "A raw tuna portion resting on ice",
  },
  {
    id: "coastal-sardines",
    name: "Coastal Sardines",
    description:
      "Small coastal fish for everyday cooking, available whole or cleaned on request.",
    preparations: ["Whole", "Cleaned"],
    category: "Fish",
    image: IMAGES.sardines,
    alt: "Fresh coastal sardines in a basin",
  },
  {
    id: "tiger-white-prawns",
    name: "Tiger & White Prawns",
    description:
      "Prawns for home meals and commercial kitchens, whole or cleaned and deveined.",
    preparations: ["Whole", "Cleaned & Deveined"],
    category: "Prawns",
    image: IMAGES.prawns,
    alt: "Raw prawns piled on crushed ice",
  },
  {
    id: "shellfish-crab",
    name: "Shellfish & Crab",
    description:
      "Seasonal shellfish and crab, selected according to what the coast brings in.",
    preparations: ["Seasonal Selection"],
    category: "Shellfish",
    image: IMAGES.shellfish,
    alt: "A crab from the seasonal shellfish selection",
  },
  {
    id: "boneless-fillets",
    name: "Custom Boneless Fillets",
    description:
      "Boneless portions cut for homes, hotels and catering teams that need a specific size.",
    preparations: ["Customized Cutting", "Hotel & Catering Requirements"],
    category: "Fillets",
    image: IMAGES.fillets,
    alt: "A boneless white fish fillet on ice",
  },
]
