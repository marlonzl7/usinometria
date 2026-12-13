import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateCompletedJob, type UpdateCompletedJobRequest } from './jobsApi'

export function useUpdateCompletedJob() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, request }: { id: number; request: UpdateCompletedJobRequest }) =>
      updateCompletedJob(id, request),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['jobs'] }),
        queryClient.invalidateQueries({ queryKey: ['manufacturing-time-rate'] }),
      ])
    },
  })
}
