import { useQuery } from '@tanstack/react-query'
import { fetchManufacturingTimeRate } from './rateApi'

export function useRate() {
  return useQuery({
    queryKey: ['manufacturing-time-rate'],
    queryFn: ({ signal }) => fetchManufacturingTimeRate(signal),
  })
}
