import { useState } from 'react'
import { JobsList } from '../features/jobs/JobsList'
import { CompleteJobModal } from '../features/jobs/CompleteJobModal'
import type { Job } from '../features/jobs/jobsApi'
import { useJobs } from '../features/jobs/useJobs'
import { getErrorMessage, toApiError } from '../shared/api/errors'

export function JobsPage() {
  const [jobToComplete, setJobToComplete] = useState<Job | null>(null)
  const jobsQuery = useJobs('IN_PROGRESS')
  const error = jobsQuery.error ? getErrorMessage(toApiError(jobsQuery.error)) : null

  return (
    <>
      <h1>Trabalhos</h1>
      <p className="sub">Visão atual dos trabalhos em fabricação. Os filtros por status entram nas próximas fatias.</p>
      <JobsList
        jobs={jobsQuery.data ?? []}
        isLoading={jobsQuery.isPending}
        error={error}
        rowActionLabel="Registrar resultado"
        onRowAction={(job) => setJobToComplete(job)}
      />
      <CompleteJobModal job={jobToComplete} onClose={() => setJobToComplete(null)} />
    </>
  )
}
