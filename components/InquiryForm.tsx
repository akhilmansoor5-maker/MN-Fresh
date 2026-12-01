"use client"

import { useEffect, useState, type FormEvent } from "react"
import { useInquiry } from "@/components/InquiryProvider"
import { CUSTOMER_TYPES, SERVICE_TYPES, type CustomerType, type ServiceType } from "@/lib/constants"
import {
  buildWhatsAppUrl,
  inquiryFormMessage,
  isValidPhone,
  type InquiryPayload,
} from "@/lib/whatsapp"

type FormValues = {
  name: string
  phone: string
  customerType: "" | CustomerType
  location: string
  seafood: string
  quantity: string
  service: "" | ServiceType
  notes: string
}

type FieldName = keyof FormValues

const EMPTY: FormValues = {
  name: "",
  phone: "",
  customerType: "",
  location: "",
  seafood: "",
  quantity: "",
  service: "",
  notes: "",
}

const FIELD_ORDER: FieldName[] = [
  "name",
  "phone",
  "customerType",
  "location",
  "seafood",
  "quantity",
  "service",
]

const FIELD_IDS: Record<FieldName, string> = {
  name: "fullName",
  phone: "phone",
  customerType: "customerType",
  location: "location",
  seafood: "seafood",
  quantity: "quantity",
  service: "preferredService",
  notes: "notes",
}

function validate(values: FormValues) {
  const errors: Partial<Record<FieldName, string>> = {}

  if (values.name.trim().length < 2) errors.name = "Enter your full name."
  if (!isValidPhone(values.phone)) {
    errors.phone = "Enter a valid 10-digit mobile number. You can include +91."
  }
  if (!values.customerType) errors.customerType = "Select a customer type."
  if (values.location.trim().length < 2) errors.location = "Enter your area or city."
  if (values.seafood.trim().length < 2) errors.seafood = "Tell us which seafood you need."
  if (values.quantity.trim().length < 1) errors.quantity = "Enter an approximate quantity."
  if (!values.service) errors.service = "Select a preferred service."

  return errors
}

export function InquiryForm() {
  const { preset } = useInquiry()
  const [values, setValues] = useState<FormValues>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [readyUrl, setReadyUrl] = useState<string | null>(null)
  const [appliedToken, setAppliedToken] = useState<number | null>(null)

  if (preset && preset.token !== appliedToken) {
    setAppliedToken(preset.token)
    setValues((current) => ({ ...current, service: preset.service }))
    setErrors((current) => ({ ...current, service: undefined }))
  }

  useEffect(() => {
    if (!preset) return
    document.getElementById(FIELD_IDS.service)?.focus({ preventScroll: true })
  }, [preset])

  function update<K extends FieldName>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field])
    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus()
      setReadyUrl(null)
      return
    }

    const payload: InquiryPayload = {
      name: values.name,
      phone: values.phone,
      customerType: values.customerType as CustomerType,
      location: values.location,
      seafood: values.seafood,
      quantity: values.quantity,
      service: values.service as ServiceType,
      notes: values.notes,
    }

    const url = buildWhatsAppUrl(inquiryFormMessage(payload))
    setReadyUrl(url)
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <section id="inquiry" className="scroll-mt-24 bg-foam" aria-labelledby="inquiry-heading">
      <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="text-[12px] font-semibold tracking-[0.2em] text-ocean sm:text-[13px]">
            ENQUIRY
          </p>
          <h2
            id="inquiry-heading"
            className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-navy sm:text-5xl"
          >
            Let&apos;s Talk Seafood.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Tell us what you need. Our team will connect with you to discuss availability and
            ordering requirements.
          </p>
          <ol className="mt-8 space-y-4 text-sm leading-relaxed text-ink">
            <li className="grid grid-cols-[auto_1fr] gap-3">
              <span className="font-display font-bold text-ocean">01</span>
              Share the seafood, quantity and the service you need.
            </li>
            <li className="grid grid-cols-[auto_1fr] gap-3">
              <span className="font-display font-bold text-ocean">02</span>
              WhatsApp opens with your message already written.
            </li>
            <li className="grid grid-cols-[auto_1fr] gap-3">
              <span className="font-display font-bold text-ocean">03</span>
              Press send in WhatsApp. That is what completes the enquiry.
            </li>
          </ol>
        </div>

        <form
          noValidate
          onSubmit={onSubmit}
          className="border border-navy/10 bg-white p-5 sm:p-8 lg:col-span-7"
          aria-describedby="inquiry-note"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="field-label">
                Full Name <RequiredMark />
              </label>
              <input
                id="fullName"
                name="name"
                autoComplete="name"
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "fullName-error" : undefined}
                className="field-input"
              />
              {errors.name ? (
                <p id="fullName-error" role="alert" className="field-error">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="phone" className="field-label">
                Phone Number <RequiredMark />
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="10-digit mobile number"
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className="field-input"
              />
              {errors.phone ? (
                <p id="phone-error" role="alert" className="field-error">
                  {errors.phone}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="customerType" className="field-label">
                Customer Type <RequiredMark />
              </label>
              <select
                id="customerType"
                name="customerType"
                value={values.customerType}
                onChange={(event) => update("customerType", event.target.value as FormValues["customerType"])}
                aria-invalid={Boolean(errors.customerType)}
                aria-describedby={errors.customerType ? "customerType-error" : undefined}
                className="field-input field-select"
              >
                <option value="">Select</option>
                {CUSTOMER_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.customerType ? (
                <p id="customerType-error" role="alert" className="field-error">
                  {errors.customerType}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="location" className="field-label">
                Location <RequiredMark />
              </label>
              <input
                id="location"
                name="location"
                autoComplete="address-level2"
                value={values.location}
                onChange={(event) => update("location", event.target.value)}
                aria-invalid={Boolean(errors.location)}
                aria-describedby={errors.location ? "location-error" : undefined}
                className="field-input"
              />
              {errors.location ? (
                <p id="location-error" role="alert" className="field-error">
                  {errors.location}
                </p>
              ) : null}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="seafood" className="field-label">
                Seafood Required <RequiredMark />
              </label>
              <input
                id="seafood"
                name="seafood"
                value={values.seafood}
                onChange={(event) => update("seafood", event.target.value)}
                aria-invalid={Boolean(errors.seafood)}
                aria-describedby={errors.seafood ? "seafood-error" : undefined}
                className="field-input"
              />
              {errors.seafood ? (
                <p id="seafood-error" role="alert" className="field-error">
                  {errors.seafood}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="quantity" className="field-label">
                Approximate Quantity <RequiredMark />
              </label>
              <input
                id="quantity"
                name="quantity"
                value={values.quantity}
                onChange={(event) => update("quantity", event.target.value)}
                aria-invalid={Boolean(errors.quantity)}
                aria-describedby="quantity-help"
                className="field-input"
              />
              <p
                id="quantity-help"
                role={errors.quantity ? "alert" : undefined}
                className={errors.quantity ? "field-error" : "mt-1.5 text-sm text-muted"}
              >
                {errors.quantity ?? "Kilograms, pieces or boxes. An estimate is enough."}
              </p>
            </div>

            <div>
              <label htmlFor="preferredService" className="field-label">
                Preferred Service <RequiredMark />
              </label>
              <select
                id="preferredService"
                name="service"
                value={values.service}
                onChange={(event) => update("service", event.target.value as FormValues["service"])}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "preferredService-error" : undefined}
                className="field-input field-select"
              >
                <option value="">Select</option>
                {SERVICE_TYPES.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              {errors.service ? (
                <p id="preferredService-error" role="alert" className="field-error">
                  {errors.service}
                </p>
              ) : null}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="notes" className="field-label">
                Additional Requirements
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={4}
                value={values.notes}
                onChange={(event) => update("notes", event.target.value)}
                className="field-input min-h-28 py-3"
              />
            </div>
          </div>

          <div className="form-actions mt-6">
            <button type="submit" className="btn btn-primary w-full sm:w-auto">
              Send Enquiry via WhatsApp
            </button>
            <p id="inquiry-note" className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              This opens WhatsApp with your details filled in. The enquiry is complete only
              after you send that message to MN FRESH FISH.
            </p>
            {readyUrl ? (
              <p role="status" className="mt-4 border border-ocean/30 bg-foam p-4 text-sm leading-relaxed text-ink">
                WhatsApp should now be open with your enquiry. Send the prefilled message to
                finish it. If nothing opened,{" "}
                <a
                  href={readyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ocean underline underline-offset-2"
                >
                  open WhatsApp again
                </a>
                .
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  )
}

function RequiredMark() {
  return (
    <>
      <span aria-hidden="true" className="text-ocean">
        *
      </span>
      <span className="sr-only"> required</span>
    </>
  )
}
