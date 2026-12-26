// Normalises a WhatsApp number to international format.
// Nigerian numbers may be typed locally (0803..., 803...). Any other country needs its country code:
// +233..., 00233..., 233... Accepts spaces, dots, brackets or hyphens.
export function normaliseNgPhone(input: string): string | null {
  const cleaned = input.replace(/[\s().-]/g, '')
  if (!cleaned) return null
  const hasPlus = cleaned.startsWith('+')
  let digits = hasPlus ? cleaned.slice(1) : cleaned.startsWith('00') ? cleaned.slice(2) : cleaned
  if (!/^\d+$/.test(digits)) return null

  const explicitInternational = hasPlus || cleaned.startsWith('00')
  if (!explicitInternational) {
    // Local Nigerian formats: 0803..., 803...
    if (/^0[789][01]\d{8}$/.test(digits)) return `+234${digits.slice(1)}`
    if (/^[789][01]\d{8}$/.test(digits)) return `+234${digits}`
  }
  // Nigerian numbers with the country code, written with or without a trunk zero.
  if (digits.startsWith('234')) {
    let rest = digits.slice(3)
    if (rest.startsWith('0')) rest = rest.slice(1)
    return /^[789][01]\d{8}$/.test(rest) ? `+234${rest}` : null
  }
  // Any other country: 8 to 15 digits, not starting with 0 (E.164).
  if (explicitInternational || digits.length >= 10) {
    return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : null
  }
  return null
}
