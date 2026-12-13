import { useMutation, useQueryClient } from '@tanstack/react-query'
import { completeJob, type CompleteJobRequest } from './jobsApi'

export function useCompleteJob() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, request }: { id: number; request: CompleteJobRequest }) => completeJob(id, request),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['jobs'] }),
        queryClient.invalidateQueries({ queryKey: ['manufacturing-time-rate'] }),
      ])
    },
  })
}
