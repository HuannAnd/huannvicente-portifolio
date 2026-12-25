'use client';

import LettersSlideInOnView from "@/components/LettersSlideInOnView";

import Input from "@/components/Input";
import { Button } from "@/components/Button";
import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { flushSync } from "react-dom";
import { contactFields, contactLimits, validateContact, revalidateContactField } from "./validation";
import { brazilianPhoneDigits, formatBrazilianPhone } from "./phone";
import type { FieldName, FormErrors } from "./validation";

interface Props extends React.PropsWithChildren { }

function ContactFieldIcon() {
  return (
    <svg height="1.75rem" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.13793 18.5511C-0.943353 13.5585 2.72367 14.5868 2.84755 11.5144C2.84755 10.1517 -0.646025 9.18537 1.88124 5.70418C3.02208 3.89172 3.67148 3.15717 6.51457 2.37165L7.6791 1.18235C7.84015 0.959358 10.9249 0.521625 11.5939 0.500978C13.6008 0.439035 17.8863 3.33796 17.8377 4.34144C17.7634 5.87762 22.0251 4.97326 23.0038 9.35881C23.4536 11.1289 23.285 11.8382 22.4091 12.7161C22.7927 13.4198 22.7225 13.8965 22.5082 14.7726C22.8179 16.061 22.392 17.1842 21.6286 18.4273C20.0472 20.6325 18.8375 21.123 15.137 18.8732L14.2203 19.7033C13.5389 21.1775 14.6415 25.1419 10.3798 24.4109C7.93732 23.992 6.93649 23.5293 7.18355 19.9758L6.30396 19.3564C3.24398 20.4094 2.0551 20.8565 1.13793 18.5511Z" stroke="currentColor" />
    </svg>
  )
}

export default function ClientContact({ children }: Props) {
  const [errors, setErrors] = useState<FormErrors>({})
  const [phone, setPhone] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)
  const hasSubmitted = useRef(false)
  const isSending = useRef(false)

  function handleChange(field: FieldName, value: string) {
    setStatus(null)
    if (hasSubmitted.current) {
      setErrors(previous => revalidateContactField(previous, field, value))
    }
  }

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const raw = input.value
    const formatted = formatBrazilianPhone(raw)

    // Mantém a posição do cursor quando o número é editado no meio.
    const cursor = input.selectionStart ?? raw.length
    const countryDigits = raw.replace(/\D/g, "").length - brazilianPhoneDigits(raw).length
    const digitsBeforeCursor = Math.max(0, raw.slice(0, cursor).replace(/\D/g, "").length - countryDigits)
    let nextCursor = formatted.length

    if (cursor < raw.length) {
      let digits = 0
      nextCursor = 0
      while (nextCursor < formatted.length && digits < digitsBeforeCursor) {
        if (/\d/.test(formatted[nextCursor])) digits++
        nextCursor++
      }
    }

    input.value = formatted
    input.setSelectionRange(nextCursor, nextCursor)
    setPhone(formatted)
    handleChange("phone", formatted)
  }

  function showFieldErrors(form: HTMLFormElement, nextErrors: FormErrors) {
    flushSync(() => setErrors(nextErrors))

    const firstInvalidField = contactFields.find(field => nextErrors[field])
    if (!firstInvalidField) return

    const input = form.elements.namedItem(firstInvalidField)
    if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
      input.focus({ preventScroll: true })
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSending.current) return

    hasSubmitted.current = true
    setStatus(null)

    const form = event.currentTarget
    const formData = new FormData(form)
    const nextErrors = validateContact(formData)

    if (contactFields.some(field => nextErrors[field])) {
      showFieldErrors(form, nextErrors)
      return
    }

    setErrors({})
    isSending.current = true
    setIsSubmitting(true)

    const body = new URLSearchParams()
    for (const field of contactFields) {
      body.set(field, String(formData.get(field) ?? ""))
    }
    body.set("website", String(formData.get("website") ?? ""))

    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 25000)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body,
        signal: controller.signal,
      })

      const result: { ok?: boolean; message?: string; errors?: FormErrors } = await response.json()

      if (!response.ok || result.ok !== true) {
        if (result.errors) showFieldErrors(form, result.errors)
        setStatus({
          type: "error",
          message: result.message ?? "Não foi possível enviar a mensagem. Tente novamente.",
        })
        return
      }

      form.reset()
      setPhone("")
      setErrors({})
      hasSubmitted.current = false
      setStatus({ type: "success", message: "Mensagem enviada com sucesso!" })
    } catch {
      setStatus({
        type: "error",
        message: "Não foi possível confirmar o envio. Seus dados foram mantidos. Tente novamente.",
      })
    } finally {
      window.clearTimeout(timeout)
      isSending.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      data-name="Contact"
      className="max-w-[100vw] relative bg-darkPrimary @mobileAndTablet:min-h-screen mx-auto pt-@section @mobileAndTablet:px-@container @desktop:pl-@container"
    >
      <LettersSlideInOnView trigger="#contact">
        <h2 className="text-@white-100">
          Entre em contato comigo, <br />
          E buscamos a melhor solução.
        </h2>
      </LettersSlideInOnView>

      <div className="grid grid-cols-[2fr_3fr] @mobileAndTablet:grid-cols-1 gap-[2vw] pt-[5vw]">
        <form
          noValidate
          onSubmit={handleSubmit}
          aria-busy={isSubmitting}
          className="flex flex-col gap-@gap @mobileAndTablet:mb-16 w-full"
        >
          <div className="grid grid-cols-2 @mobileAndTablet:grid-cols-1 gap-[1vw] @mobileAndTablet:gap-@gap">
            <Input.Root error={errors.name}>
              <Input.Label>Nome</Input.Label>
              <Input.Wrapper>
                <Input.Field
                  name="name"
                  onChange={event => handleChange("name", event.target.value)}
                  autoComplete="given-name"
                  maxLength={contactLimits.name}
                  readOnly={isSubmitting}
                  required
                />
                <Input.Icon>
                  <ContactFieldIcon />
                </Input.Icon>
              </Input.Wrapper>
              <Input.Error />
            </Input.Root>

            <Input.Root error={errors.surname}>
              <Input.Label>Sobrenome</Input.Label>
              <Input.Wrapper>
                <Input.Field
                  name="surname"
                  onChange={event => handleChange("surname", event.target.value)}
                  autoComplete="family-name"
                  maxLength={contactLimits.surname}
                  readOnly={isSubmitting}
                  required
                />
                <Input.Icon>
                  <ContactFieldIcon />
                </Input.Icon>
              </Input.Wrapper>
              <Input.Error />
            </Input.Root>
          </div>

          <Input.Root error={errors.email}>
            <Input.Label>Seu melhor e-mail</Input.Label>
            <Input.Wrapper>
              <Input.Field
                name="email"
                onChange={event => handleChange("email", event.target.value)}
                type="email"
                autoComplete="email"
                maxLength={contactLimits.email}
                readOnly={isSubmitting}
                required
              />
              <Input.Icon>
                <ContactFieldIcon />
              </Input.Icon>
            </Input.Wrapper>
            <Input.Error />
          </Input.Root>

          <div className="grid grid-cols-2 @mobileAndTablet:grid-cols-1 gap-[1vw]">
            <Input.Root error={errors.phone}>
              <Input.Label>Celular</Input.Label>
              <Input.Wrapper>
                <span aria-hidden="true" className="shrink-0 font-alte font-normal text-@white-300 text-[1.25vw] @mobileAndTablet:text-base tracking-[-0.03em] leading-none pl-[1.0417vw] @mobileAndTablet:pl-4">
                  +55
                </span>
                <Input.Field
                  name="phone"
                  value={phone}
                  onChange={handlePhoneChange}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  aria-label="Celular brasileiro (+55)"
                  readOnly={isSubmitting}
                  className="!pl-[0.25em] @mobileAndTablet:!pl-[0.25em]"
                />
                <Input.Icon>
                  <ContactFieldIcon />
                </Input.Icon>
              </Input.Wrapper>
              <Input.Error />
            </Input.Root>
          </div>

          <Input.Root error={errors.message}>
            <Input.Label>Mensagem</Input.Label>
            <Input.Wrapper>
              <Input.Textarea
                name="message"
                onChange={event => handleChange("message", event.target.value)}
                rows={7}
                className="min-h-[14.5vw] @mobileAndTablet:min-h-[10rem]"
                maxLength={contactLimits.message}
                readOnly={isSubmitting}
                required
              />
              <Input.Icon>
                <ContactFieldIcon />
              </Input.Icon>
            </Input.Wrapper>
            <Input.Error />
          </Input.Root>

          <input type="text" name="website" hidden aria-hidden="true" tabIndex={-1} autoComplete="off" />

          <Button.Root
            className={isSubmitting ? "mt-8 mx-auto" : "mt-8 mx-auto @mobileAndTablet:w-full"}
            type="submit"
            loading={isSubmitting}
            aria-label={isSubmitting ? "Enviando mensagem" : "Enviar mensagem"}
          >
            <Button.Label>Enviar</Button.Label>
            <Button.Icon>
              <ContactFieldIcon />
            </Button.Icon>
          </Button.Root>

          {status && (
            <span
              role={status.type === "error" ? "alert" : "status"}
              className={`font-alte text-[clamp(0.875rem,1vw,1rem)] text-center ${status.type === "error" ? "text-[#FFAE4C]" : "text-[#BDDDFF]"}`}
            >
              {status.message}
            </span>
          )}
        </form>
        <article className="relative flex flex-col gap-[7vw] @mobileAndTablet:gap-4 w-full h-auto">
          <div className="flex items-center gap-0 w-[31vw] self-end @mobileAndTablet:self-start">
            <h5>Socials</h5>
            <h5 className="aspect-square h-[100cmin]">2</h5>
          </div>
          <div className="flex @desktop:flex-col @mobileAndTablet:flex-row @mobileAndTablet:pt-@section w-full [&>*:nth-child(odd)]:self-end [&>*:nth-child(even)]:self-start [&>*:not(:first-child)]:-mt-[4vw]">
            {children}
          </div>
        </article>
      </div>
    </section>
  )
}