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

export interface CompleteJobRequest {
  actualTime: number
}

export interface CompleteJobResponse extends Omit<Job, 'actualTime'> {
  actualTime: number
  difference: number
}

export interface CancelJobResponse extends Job {}

export interface UpdateCompletedJobRequest {
  name?: string
  volume?: number
  actualTime?: number
}

export interface UpdateCompletedJobResponse extends Job {}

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

export async function completeJob(id: number, request: CompleteJobRequest): Promise<CompleteJobResponse> {
  const { data } = await api.patch<CompleteJobResponse>(`/jobs/${id}/complete`, request)
  return data
}

export async function cancelJob(id: number): Promise<CancelJobResponse> {
  const { data } = await api.patch<CancelJobResponse>(`/jobs/${id}/cancel`)
  return data
}

export async function updateCompletedJob(
  id: number,
  request: UpdateCompletedJobRequest,
): Promise<UpdateCompletedJobResponse> {
  const { data } = await api.patch<UpdateCompletedJobResponse>(`/jobs/${id}`, request)
  return data
}

export function getJobDifference(job: Job): number | null {
  if (job.status !== 'COMPLETED' || job.actualTime === null) return null
  return Math.round((job.actualTime - job.estimatedTime) * 100) / 100
}
