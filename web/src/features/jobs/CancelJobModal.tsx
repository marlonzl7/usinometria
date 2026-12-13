import type { Job } from './jobsApi'
import { useCancelJob } from './useCancelJob'

interface CancelJobModalProps {
  job: Job | null
  onClose: () => void
}

export function CancelJobModal({ job, onClose }: CancelJobModalProps) {
  const currentJob = job
  const cancelMutation = useCancelJob()

  if (!currentJob) return null

  const activeJob = currentJob

  async function handleCancel() {
    await cancelMutation.mutateAsync(activeJob.id)
    onClose()
  }

  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="cancel-job-title" onClick={(event) => event.stopPropagation()}>
        <div className="modal__header">
          <div>
            <p className="card__label">Cancelar trabalho</p>
            <h2 id="cancel-job-title">{activeJob.name}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Fechar">✕</button>
        </div>

        <p className="sub">Cancelar não afeta a taxa e remove o trabalho da fila de fabricação.</p>

        <div className="form__actions">
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            Voltar
          </button>
          <button type="button" className="btn btn--danger" onClick={handleCancel} disabled={cancelMutation.isPending}>
            {cancelMutation.isPending ? 'Cancelando…' : 'Cancelar trabalho'}
          </button>
        </div>
      </div>
    </div>
  )
}
