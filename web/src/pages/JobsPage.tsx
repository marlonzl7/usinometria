import { useState } from 'react'
import { JobsFilters } from '../features/jobs/JobsFilters'
import { CancelJobModal } from '../features/jobs/CancelJobModal'
import { JobsList } from '../features/jobs/JobsList'
import { CompleteJobModal } from '../features/jobs/CompleteJobModal'
import type { Job } from '../features/jobs/jobsApi'
import { useJobs } from '../features/jobs/useJobs'
import { getErrorMessage, toApiError } from '../shared/api/errors'

export function JobsPage() {
  const [jobToComplete, setJobToComplete] = useState<Job | null>(null)
  const [jobToCancel, setJobToCancel] = useState<Job | null>(null)
  const [filter, setFilter] = useState<'IN_PROGRESS' | 'CANCELED'>('IN_PROGRESS')
  const jobsQuery = useJobs(filter)
  const error = jobsQuery.error ? getErrorMessage(toApiError(jobsQuery.error)) : null

  return (
    <>
      <h1>Trabalhos</h1>
      <p className="sub">Visão dos trabalhos em fabricação e cancelados.</p>
      <JobsFilters value={filter} onChange={setFilter} />
      <JobsList
        jobs={jobsQuery.data ?? []}
        isLoading={jobsQuery.isPending}
        error={error}
        title={filter === 'IN_PROGRESS' ? 'Trabalhos em fabricação' : 'Trabalhos cancelados'}
        badgeLabel={filter === 'IN_PROGRESS' ? 'Em fabricação' : 'Cancelado'}
        rowActionLabel={filter === 'IN_PROGRESS' ? 'Registrar resultado' : undefined}
        onRowAction={filter === 'IN_PROGRESS' ? (job) => setJobToComplete(job) : undefined}
        secondaryRowActionLabel={filter === 'IN_PROGRESS' ? 'Cancelar' : undefined}
        onSecondaryRowAction={filter === 'IN_PROGRESS' ? (job) => setJobToCancel(job) : undefined}
      />
      <CompleteJobModal job={jobToComplete} onClose={() => setJobToComplete(null)} />
      <CancelJobModal job={jobToCancel} onClose={() => setJobToCancel(null)} />
    </>
  )
}
