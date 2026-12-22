import { brazilianPhoneDigits } from "./phone"

export const contactFields = ["name", "surname", "email", "phone", "message"] as const

export type FieldName = (typeof contactFields)[number]
export type FormErrors = Partial<Record<FieldName, string>>
type ContactData = Pick<FormData, "get">

export const contactLimits = {
  name: 100,
  surname: 100,
  email: 254,
  message: 5000,
}

export function validateField(name: FieldName, rawValue: string): string | undefined {
  const value = rawValue.trim()

  switch (name) {
    case "name":
      if (!value) return "Preencha seu nome."
      if (value.length > contactLimits.name) return "Nome muito longo."
      return undefined
    case "surname":
      if (!value) return "Preencha seu sobrenome."
      if (value.length > contactLimits.surname) return "Sobrenome muito longo."
      return undefined
    case "email":
      if (!value) return "Preencha seu e-mail."
      if (value.length > contactLimits.email || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(value)) {
        return "Informe um e-mail válido."
      }
      return undefined
    case "phone":
      if (value && (!/^\+?[\d\s().-]+$/.test(value) || !/^\d{11}$/.test(brazilianPhoneDigits(value)))) {
        return "Informe o DDD e os 9 dígitos do celular."
      }
      return undefined
    case "message":
      if (!value) return "Preencha sua mensagem."
      if (value.length > contactLimits.message) return "Mensagem muito longa."
      return undefined
  }
}

// A mesma validação é utilizada pelo formulário e pelo endpoint.
export function validateContact(data: ContactData): FormErrors {
  const errors: FormErrors = {}

  for (const field of contactFields) {
    const raw = data.get(field)
    const error = validateField(field, typeof raw === "string" ? raw : "")
    if (error) errors[field] = error
  }

  return errors
}

export function revalidateContactField(
  errors: FormErrors,
  field: FieldName,
  value: string
): FormErrors {
  const error = validateField(field, value)
  if (error === errors[field]) return errors

  const next = { ...errors }
  if (error) next[field] = error
  else delete next[field]

  return next
}
