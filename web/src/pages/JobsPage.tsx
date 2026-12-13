import { JobsList } from '../features/jobs/JobsList'
import { useJobs } from '../features/jobs/useJobs'
import { getErrorMessage, toApiError } from '../shared/api/errors'

export function JobsPage() {
  const jobsQuery = useJobs('IN_PROGRESS')
  const error = jobsQuery.error ? getErrorMessage(toApiError(jobsQuery.error)) : null

  return (
    <>
      <h1>Trabalhos</h1>
      <p className="sub">Visão atual dos trabalhos em fabricação. Os filtros por status entram nas próximas fatias.</p>
      <JobsList jobs={jobsQuery.data ?? []} isLoading={jobsQuery.isPending} error={error} />
    </>
  )
}
