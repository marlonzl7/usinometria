import { useQuery } from '@tanstack/react-query'
import { fetchJobs } from './jobsApi'

export function useCompletedJobs() {
  return useQuery({
    queryKey: ['jobs', 'COMPLETED'],
    queryFn: ({ signal }) => fetchJobs('COMPLETED', signal),
  })
}
