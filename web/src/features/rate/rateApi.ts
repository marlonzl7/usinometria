import { api } from '../../shared/api/client'

export interface ManufacturingTimeRate {
  rate: number | null
  quantity: number
}

export async function fetchManufacturingTimeRate(signal?: AbortSignal): Promise<ManufacturingTimeRate> {
  const { data } = await api.get<ManufacturingTimeRate>('/jobs/rate', { signal })
  return data
}
