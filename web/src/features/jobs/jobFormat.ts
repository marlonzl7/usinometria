import { formatHoursMinutes, formatDateTime } from '../../shared/time'

export function formatVolume(volume: number): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(volume)
}

export function formatEstimatedTime(hours: number): string {
  return formatHoursMinutes(hours)
}

export function formatJobCreatedAt(value: string): string {
  return formatDateTime(value)
}
