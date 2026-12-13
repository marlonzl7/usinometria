import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cancelJob } from './jobsApi'

export function useCancelJob() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => cancelJob(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['jobs'] }),
        queryClient.invalidateQueries({ queryKey: ['manufacturing-time-rate'] }),
      ])
    },
  })
}
