import { formatSignedHoursMinutes } from '../../shared/time'
import { getJobDifference, type Job } from './jobsApi'
import { formatEstimatedTime, formatJobCreatedAt, formatVolume } from './jobFormat'

interface JobsTableProps {
  jobs: Job[]
  isLoading: boolean
  error: string | null
  onEditJob?: (job: Job) => void
}

export function JobsTable({ jobs, isLoading, error, onEditJob }: JobsTableProps) {
  return (
    <section className="card jobs-card" aria-labelledby="history-title">
      <div className="section-header">
        <div>
          <p className="card__label">Histórico</p>
          <h2 id="history-title">Trabalhos concluídos</h2>
        </div>
      </div>

      {isLoading ? (
        <p className="jobs-state">Carregando histórico…</p>
      ) : error ? (
        <p className="jobs-state jobs-state--error" role="alert">
          {error}
        </p>
      ) : jobs.length === 0 ? (
        <p className="jobs-state">Nenhum trabalho concluído ainda.</p>
      ) : (
        <ul className="history-list">
          {jobs.map((job) => {
            const difference = getJobDifference(job)

            return (
              <li key={job.id} className="history-item">
                <div className="history-item__top">
                  <strong>{job.name}</strong>
                  <span className="job-pill job-pill--done">Concluído</span>
                </div>
                <p className="job-item__meta">
                  {formatVolume(job.volume)} mm³ · estimado {formatEstimatedTime(job.estimatedTime)} · real{' '}
                  {job.actualTime !== null ? formatEstimatedTime(job.actualTime) : '—'}
                </p>
                <p className="history-item__difference">
                  Diferença: {difference === null ? '—' : formatSignedHoursMinutes(difference)}
                </p>
                <p className="job-item__meta">
                  Concluído em {job.finishedAt ? formatJobCreatedAt(job.finishedAt) : '—'}
                  {job.editedAt ? ` · editado em ${formatJobCreatedAt(job.editedAt)}` : ''}
                </p>
                {onEditJob && (
                  <div className="job-item__actions">
                    <button type="button" className="btn btn--secondary" onClick={() => onEditJob(job)}>
                      Editar concluído
                    </button>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
