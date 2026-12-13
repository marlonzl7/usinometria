import { useQuery } from '@tanstack/react-query'
import { fetchJobs, type JobStatus } from './jobsApi'

export function useJobs(status: JobStatus | null) {
  return useQuery({
    queryKey: ['jobs', status ?? 'all'],
    queryFn: ({ signal }) => fetchJobs(status, signal),
  })
}
