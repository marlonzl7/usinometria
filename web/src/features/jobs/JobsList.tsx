import type { Job } from './jobsApi'
import { formatEstimatedTime, formatJobCreatedAt, formatVolume } from './jobFormat'

interface JobsListProps {
  jobs: Job[]
  isLoading: boolean
  error: string | null
  actionLabel?: string
  onAction?: () => void
  rowActionLabel?: string
  onRowAction?: (job: Job) => void
}

function getEmptyMessage(count: number): string {
  return count === 0 ? 'Nenhum trabalho em fabricação no momento.' : 'Sem resultados.'
}

export function JobsList({ jobs, isLoading, error, actionLabel, onAction, rowActionLabel, onRowAction }: JobsListProps) {
  return (
    <section className="card jobs-card" aria-labelledby="jobs-card-title">
      <div className="section-header">
        <div>
          <p className="card__label">Acompanhamento</p>
          <h2 id="jobs-card-title">Trabalhos em fabricação</h2>
        </div>
        {actionLabel && onAction && (
          <button type="button" className="btn btn--secondary" onClick={onAction}>
            {actionLabel}
          </button>
        )}
      </div>

      {isLoading ? (
        <p className="jobs-state">Carregando trabalhos…</p>
      ) : error ? (
        <p className="jobs-state jobs-state--error" role="alert">
          {error}
        </p>
      ) : jobs.length === 0 ? (
        <p className="jobs-state">{getEmptyMessage(jobs.length)}</p>
      ) : (
        <ul className="jobs-list">
          {jobs.map((job) => (
            <li key={job.id} className="job-item">
              <div>
                <div className="job-item__title">
                  <strong>{job.name}</strong>
                  <span className="job-pill">Em fabricação</span>
                </div>
                <p className="job-item__meta">
                  {formatVolume(job.volume)} mm³ · estimado {formatEstimatedTime(job.estimatedTime)} · criado em{' '}
                  {formatJobCreatedAt(job.createdAt)}
                </p>
              </div>
              {rowActionLabel && onRowAction && (
                <button type="button" className="btn btn--secondary" onClick={() => onRowAction(job)}>
                  {rowActionLabel}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
