const MINUTES_PER_HOUR = 60

export function minutesToDecimalHours(minutes: number): number {
  return Math.round((minutes / MINUTES_PER_HOUR) * 100) / 100
}

export function decimalHoursToMinutes(hours: number): number {
  return Math.round(hours * MINUTES_PER_HOUR)
}

export function formatHoursMinutes(hours: number): string {
  const totalMinutes = decimalHoursToMinutes(hours)
  const sign = totalMinutes < 0 ? '-' : ''
  const absoluteMinutes = Math.abs(totalMinutes)
  const wholeHours = Math.trunc(absoluteMinutes / MINUTES_PER_HOUR)
  const minutes = absoluteMinutes % MINUTES_PER_HOUR

  return `${sign}${wholeHours}h ${String(minutes).padStart(2, '0')}min`
}

export function formatSignedHoursMinutes(hours: number): string {
  const totalMinutes = decimalHoursToMinutes(hours)
  const sign = totalMinutes > 0 ? '+' : totalMinutes < 0 ? '-' : ''
  const absoluteMinutes = Math.abs(totalMinutes)
  const wholeHours = Math.trunc(absoluteMinutes / MINUTES_PER_HOUR)
  const minutes = absoluteMinutes % MINUTES_PER_HOUR

  return `${sign}${wholeHours}h ${String(minutes).padStart(2, '0')}min`
}

export function formatHoursMinutesInput(hours: number): string {
  const totalMinutes = decimalHoursToMinutes(hours)
  const absoluteMinutes = Math.abs(totalMinutes)
  const wholeHours = Math.trunc(absoluteMinutes / MINUTES_PER_HOUR)
  const minutes = absoluteMinutes % MINUTES_PER_HOUR

  return `${String(wholeHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

export function calculateDifferenceHours(actualHours: number, estimatedHours: number): number {
  return Math.round((actualHours - estimatedHours) * 100) / 100
}

export function parseHoursMinutes(value: string): number | null {
  const normalized = value.trim().toLowerCase().replace(/\s+/g, '')
  const match = normalized.match(/^(\d{1,5}):?(\d{2})$/)

  if (!match) return null

  const hours = Number(match[1])
  const minutes = Number(match[2])

  if (minutes >= 60) return null

  return minutesToDecimalHours(hours * MINUTES_PER_HOUR + minutes)
}

export function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(value))
}
