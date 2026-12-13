import { useState } from 'react'
import { useRate } from '../features/rate/useRate'
import { RateCard } from '../features/rate/RateCard'
import { JobsList } from '../features/jobs/JobsList'
import { CreateJobModal } from '../features/jobs/CreateJobModal'
import { CompleteJobModal } from '../features/jobs/CompleteJobModal'
import { CancelJobModal } from '../features/jobs/CancelJobModal'
import type { Job } from '../features/jobs/jobsApi'
import { useJobs } from '../features/jobs/useJobs'
import { getErrorMessage, toApiError } from '../shared/api/errors'

export function DashboardPage() {
  const [isCreateJobOpen, setIsCreateJobOpen] = useState(false)
  const [jobToComplete, setJobToComplete] = useState<Job | null>(null)
  const [jobToCancel, setJobToCancel] = useState<Job | null>(null)
  const rateQuery = useRate()
  const jobsQuery = useJobs('IN_PROGRESS')

  const error = rateQuery.error ? getErrorMessage(toApiError(rateQuery.error)) : null
  const jobsError = jobsQuery.error ? getErrorMessage(toApiError(jobsQuery.error)) : null

  return (
    <>
      <h1>Dashboard</h1>
      <p className="sub">Taxa atual e explicação do cálculo. Os trabalhos em fabricação entram nas próximas fatias.</p>
      <RateCard
        rate={rateQuery.data?.rate ?? null}
        quantity={rateQuery.data?.quantity ?? 0}
        isLoading={rateQuery.isPending}
        error={error}
      />
      <div className="spacer" />
      <JobsList
        jobs={jobsQuery.data ?? []}
        isLoading={jobsQuery.isPending}
        error={jobsError}
        actionLabel="+ Nova estimativa"
        onAction={() => setIsCreateJobOpen(true)}
        rowActionLabel="Registrar resultado"
        onRowAction={(job) => setJobToComplete(job)}
      />
      <CreateJobModal
        open={isCreateJobOpen}
        rate={rateQuery.data?.rate ?? null}
        onClose={() => setIsCreateJobOpen(false)}
      />
      <CompleteJobModal job={jobToComplete} onClose={() => setJobToComplete(null)} />
      <CancelJobModal job={jobToCancel} onClose={() => setJobToCancel(null)} />
    </>
  )
}
