/**
 * Verified business details for MN FRESH FISH.
 * Do not add street addresses, opening hours, prices, or awards here.
 * Set NEXT_PUBLIC_SITE_URL to the live domain before launch.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://akhilmansoor5-maker.github.io/MN-Fresh"
).replace(/\/$/, "")

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export function assetPath(path: string) {
  return `${BASE_PATH}${path}`
}

export const BUSINESS = {
  name: "MN FRESH FISH",
  location: "Kochi, Kerala, India",
  phoneDisplay: "+91 6282046982",
  phoneTel: "+916282046982",
  whatsappNumber: "916282046982",
  instagramHandle: "@mn_fresh_fish",
  instagramUrl: "https://www.instagram.com/mn_fresh_fish/",
  facebookName: "MN FRESH FISH",
  /** Official Facebook URL is not on file. Do not guess one. */
  facebookUrl: null as string | null,
} as const

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#seafood", label: "Our Seafood" },
  { href: "#sourcing", label: "Sourcing" },
  { href: "#contact", label: "Contact" },
] as const

export const CUSTOMER_TYPES = [
  "Home Customer",
  "Hotel / Restaurant",
  "Catering Business",
  "Retail Store",
  "Wholesale Buyer",
  "Other",
] as const

export const SERVICE_TYPES = [
  "Home Delivery",
  "Wholesale Supply",
  "Custom Cutting",
  "Other Enquiry",
] as const

export type CustomerType = (typeof CUSTOMER_TYPES)[number]
export type ServiceType = (typeof SERVICE_TYPES)[number]

export const SOURCING_LOCATIONS = [
  "Kochi",
  "Thoppumpady",
  "Kandakkadavu",
  "Chethy",
] as const

export const IMAGES = {
  hero: "/images/hero-seafood-on-ice.jpg",
  about: "/images/kochi-fish-stall.jpg",
  wholesale: "/images/fort-kochi-fish-landing.jpg",
  retail: "/images/prawns-with-lemon.jpg",
  sourcing: "/images/kerala-fishing-harbour.jpg",
  pomfret: "/images/pomfret-on-ice.jpg",
  tuna: "/images/tuna-steak.jpg",
  sardines: "/images/coastal-sardines.jpg",
  prawns: "/images/prawns-on-ice.jpg",
  shellfish: "/images/crab-shellfish.jpg",
  fillets: "/images/boneless-fish-fillet.jpg",
} as const

export const PHOTO_CREDITS = [
  {
    label: "Pomfret",
    author: "Galib Tufan",
    license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Black_pomfret_in_India.jpg",
  },
  {
    label: "Kochi fish stall",
    author: "Dumphasizer",
    license: "CC BY-SA 2.0",
    href: "https://commons.wikimedia.org/wiki/File:Kerala_-_Fresh_Fish_in_Kochi_(15784067569).jpg",
  },
  {
    label: "Fort Kochi landing",
    author: "Alexey Komarov",
    license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Fish_for_sale,_Fort_Kochi,_India,_2_March_2019.jpg",
  },
  {
    label: "Sardines",
    author: "Wikitanu",
    license: "CC BY-SA 3.0",
    href: "https://commons.wikimedia.org/wiki/File:%E0%B4%AE%E0%B4%A4%E0%B5%8D%E0%B4%A4%E0%B4%BF1.jpg",
  },
  {
    label: "Kerala harbour",
    author: "Sanu N",
    license: "CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Munambam_Fishing_Harbour_aerial_view.jpg",
  },
] as const
