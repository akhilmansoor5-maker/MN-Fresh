import { BUSINESS, type CustomerType, type ServiceType } from "@/lib/constants"

export type InquiryPayload = {
  name: string
  phone: string
  customerType: CustomerType
  location: string
  seafood: string
  quantity: string
  service: ServiceType
  notes: string
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function generalEnquiryMessage() {
  return [
    "Hello MN FRESH FISH,",
    "",
    "I would like to enquire about fresh seafood.",
    "",
    "Please share the current availability and pricing.",
    "",
    "Thank you.",
  ].join("\n")
}

export function productEnquiryMessage(productName: string) {
  return `Hi MN FRESH FISH, I'm interested in ordering ${productName}. Please share the availability and price.`
}

export function wholesaleEnquiryMessage() {
  return [
    "Hello MN FRESH FISH,",
    "",
    "I would like to request wholesale pricing for seafood supply.",
    "",
    "Please contact me with availability and quotation details.",
    "",
    "Thank you.",
  ].join("\n")
}

export function homeDeliveryMessage() {
  return [
    "Hello MN FRESH FISH,",
    "",
    "I would like to order fresh fish for home in Kochi.",
    "",
    "Please share the current availability, cleaning options and delivery details.",
    "",
    "Thank you.",
  ].join("\n")
}

export function inquiryFormMessage(data: InquiryPayload) {
  const notes = data.notes.trim() || "None"

  return [
    "Hello MN FRESH FISH,",
    "",
    "I would like to make an enquiry.",
    "",
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Customer Type: ${data.customerType}`,
    `Location: ${data.location.trim()}`,
    `Seafood Required: ${data.seafood.trim()}`,
    `Quantity: ${data.quantity.trim()}`,
    `Service Required: ${data.service}`,
    `Additional Requirements: ${notes}`,
    "",
    "Please contact me with availability and pricing details.",
    "",
    "Thank you.",
  ].join("\n")
}

export function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "")

  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits)
  if (digits.length === 11 && digits.startsWith("0")) {
    return /^0[6-9]\d{9}$/.test(digits)
  }
  if (digits.length === 12 && digits.startsWith("91")) {
    return /^91[6-9]\d{9}$/.test(digits)
  }

  return false
}
