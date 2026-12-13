export function truncateToDecimals(value: number, decimals: number): number {
  const factor = 10 ** decimals
  return Math.trunc(value * factor) / factor
}

export function formatRate(rate: number | null): string {
  if (rate === null) return '—'

  const truncated = truncateToDecimals(rate, 2)
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(truncated)
}

export function formatQuantity(quantity: number): string {
  return new Intl.NumberFormat('pt-BR').format(quantity)
}
