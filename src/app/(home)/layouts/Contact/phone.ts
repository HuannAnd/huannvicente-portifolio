export function brazilianPhoneDigits(value: string) {
  const digits = value.replace(/\D/g, "")

  return /^\s*\+55/.test(value) || (digits.length === 13 && digits.startsWith("55"))
    ? digits.slice(2)
    : digits
}

export function formatBrazilianPhone(value: string) {
  const digits = brazilianPhoneDigits(value).slice(0, 11)
  if (!digits) return ""
  if (digits.length < 3) return `(${digits}`
  if (digits.length === 3) return `(${digits.slice(0, 2)}) ${digits[2]}`

  const firstPart = `(${digits.slice(0, 2)}) ${digits[2]} ${digits.slice(3, 7)}`
  return digits.length > 7 ? `${firstPart}-${digits.slice(7)}` : firstPart
}
