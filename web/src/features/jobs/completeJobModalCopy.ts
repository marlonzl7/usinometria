import { formatHoursMinutes, formatSignedHoursMinutes } from '../../shared/time'
import type { CompleteJobResponse } from './jobsApi'

export function getEstimatedJobLabel(): string {
  return 'Dados de trabalho (estimativa)'
}

export function getSavedJobPrimaryValue(result: CompleteJobResponse): string {
  return formatHoursMinutes(result.actualTime)
}

export function getSavedJobDifferenceLabel(result: CompleteJobResponse): string {
  return `Diferença: ${formatSignedHoursMinutes(result.difference)}`
}
