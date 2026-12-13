import { api } from '../../shared/api/client'

export type JobStatus = 'IN_PROGRESS' | 'COMPLETED' | 'CANCELED'

export interface Job {
  id: number
  name: string
  volume: number
  estimatedTime: number
  actualTime: number | null
  status: JobStatus
  createdAt: string
  finishedAt: string | null
  canceledAt: string | null
  editedAt: string | null
}

export interface CreateJobRequest {
  name: string
  volume: number
}

export interface CreateJobResponse extends Job {
  rateUsed: number
}

export async function fetchJobs(status: JobStatus | null, signal?: AbortSignal): Promise<Job[]> {
  const { data } = await api.get<Job[]>('/jobs', {
    signal,
    params: status ? { status } : undefined,
  })

  return data
}

export async function createJob(request: CreateJobRequest): Promise<CreateJobResponse> {
  const { data } = await api.post<CreateJobResponse>('/jobs', request)
  return data
}
