import { useState } from 'react'
import { JobsTable } from '../features/jobs/JobsTable'
import { EditCompletedJobModal } from '../features/jobs/EditCompletedJobModal'
import type { Job } from '../features/jobs/jobsApi'
import { useCompletedJobs } from '../features/jobs/useCompletedJobs'
import { getErrorMessage, toApiError } from '../shared/api/errors'

export function HistoryPage() {
  const [jobToEdit, setJobToEdit] = useState<Job | null>(null)
  const completedJobsQuery = useCompletedJobs()
  const error = completedJobsQuery.error ? getErrorMessage(toApiError(completedJobsQuery.error)) : null

  return (
    <>
      <h1>Histórico</h1>
      <p className="sub">Trabalhos concluídos, com estimado × real e diferença.</p>
      <JobsTable
        jobs={completedJobsQuery.data ?? []}
        isLoading={completedJobsQuery.isPending}
        error={error}
        onEditJob={(job) => setJobToEdit(job)}
      />
      <EditCompletedJobModal key={jobToEdit?.id ?? 'none'} job={jobToEdit} onClose={() => setJobToEdit(null)} />
    </>
  )
}
