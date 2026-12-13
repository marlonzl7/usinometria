import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createJob, type CreateJobRequest } from './jobsApi'

export function useCreateJob() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: CreateJobRequest) => createJob(request),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['jobs'] }),
        queryClient.invalidateQueries({ queryKey: ['manufacturing-time-rate'] }),
      ])
    },
  })
}
