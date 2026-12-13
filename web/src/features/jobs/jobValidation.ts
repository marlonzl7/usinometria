import { parseHoursMinutes } from '../../shared/time'

const NAME_MAX_LENGTH = 150
const VOLUME_MAX_INTEGER_DIGITS = 10
const VOLUME_MAX_FRACTION_DIGITS = 2

export function sanitizeDecimalInput(value: string): string {
  return value.trim().replace(',', '.')
}

export function validateJobName(value: string): string | null {
  if (!value.trim()) return 'é obrigatório'
  if (value.trim().length > NAME_MAX_LENGTH) return 'deve ter no máximo 150 caracteres'
  return null
}

export function validateJobVolume(value: string): string | null {
  const normalized = sanitizeDecimalInput(value)

  if (!normalized) return 'é obrigatório'

  const parsed = Number(normalized)
  if (!Number.isFinite(parsed)) return 'deve ser um número válido'
  if (parsed <= 0) return 'deve ser maior que zero'

  const [integerPart, fractionPart = ''] = normalized.split('.')
  const integerDigits = integerPart.replace(/^0+(?=\d)/, '').length
  const fractionDigits = fractionPart.length

  if (integerDigits > VOLUME_MAX_INTEGER_DIGITS || fractionDigits > VOLUME_MAX_FRACTION_DIGITS) {
    return 'deve ter no máximo 10 dígitos inteiros e 2 casas decimais'
  }

  return null
}

export function parseDecimalInput(value: string): number | null {
  const normalized = sanitizeDecimalInput(value)
  if (!normalized) return null

  const parsed = Number(normalized)
  return Number.isFinite(parsed) ? parsed : null
}

export function validateActualTime(value: string): string | null {
  if (!value.trim()) return 'é obrigatório'

  const parsed = parseHoursMinutes(value)
  if (parsed === null) return 'use o formato hh:mm'
  if (parsed <= 0) return 'deve ser maior que zero'

  return null
}

export function parseActualTime(value: string): number | null {
  return parseHoursMinutes(value)
}
