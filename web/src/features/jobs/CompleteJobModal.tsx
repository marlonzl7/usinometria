import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { getErrorMessage, parseFieldErrors, toApiError } from '../../shared/api/errors'
import { calculateDifferenceHours, formatHoursMinutes, formatHoursMinutesInput, formatSignedHoursMinutes } from '../../shared/time'
import type { CompleteJobResponse, Job } from './jobsApi'
import { getEstimatedJobLabel, getSavedJobDifferenceLabel, getSavedJobPrimaryValue } from './completeJobModalCopy'
import { useCompleteJob } from './useCompleteJob'
import { parseActualTime, validateActualTime } from './jobValidation'

interface CompleteJobModalProps {
  job: Job | null
  onClose: () => void
}

interface FieldErrors {
  actualTime?: string
}

export function CompleteJobModal({ job, onClose }: CompleteJobModalProps) {
  const currentJob = job
  const completeJob = useCompleteJob()
  const [actualTime, setActualTime] = useState(
    currentJob?.actualTime === null || currentJob?.actualTime === undefined
      ? ''
      : formatHoursMinutesInput(currentJob.actualTime),
  )
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [completedResult, setCompletedResult] = useState<CompleteJobResponse | null>(null)

  const parsedActualTime = parseActualTime(actualTime)
  const differencePreview = useMemo(() => {
    if (!currentJob || parsedActualTime === null) return null
    return calculateDifferenceHours(parsedActualTime, currentJob.estimatedTime)
  }, [currentJob, parsedActualTime])

  if (!currentJob) return null

  const activeJob = currentJob

  function resetForm() {
    setActualTime('')
    setFieldErrors({})
    setFormError(null)
    setCompletedResult(null)
  }

  function closeModal() {
    resetForm()
    onClose()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const actualTimeError = validateActualTime(actualTime)
    if (actualTimeError || parsedActualTime === null) {
      setFieldErrors({ actualTime: actualTimeError ?? 'use o formato hh:mm' })
      setFormError(null)
      return
    }

    setFieldErrors({})
    setFormError(null)

    try {
      const response = await completeJob.mutateAsync({
        id: activeJob.id,
        request: { actualTime: parsedActualTime },
      })

      setCompletedResult(response)
    } catch (error) {
      const apiError = toApiError(error)

      if (apiError.code === 'VALIDATION_ERROR' && apiError.details.length > 0) {
        const parsed = parseFieldErrors(apiError.details)
        setFieldErrors({ actualTime: parsed.fields.actualTime })
        setFormError(parsed.general[0] ?? null)
        return
      }

      setFormError(getErrorMessage(apiError))
    }
  }

  const submittedActualTime = parseActualTime(actualTime)

  return (
    <div className="modal-overlay" role="presentation" onClick={closeModal}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="complete-job-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal__header">
          <div>
            <p className="card__label">Registrar resultado</p>
            <h2 id="complete-job-title">{currentJob.name}</h2>
          </div>
          <button type="button" className="icon-button" onClick={closeModal} aria-label="Fechar">
            ✕
          </button>
        </div>

        <div className="preview-box">
          <p className="card__label">{getEstimatedJobLabel()}</p>
          <strong>{formatHoursMinutes(currentJob.estimatedTime)}</strong>
          <small>{currentJob.volume.toFixed(2)} mm³ · em fabricação</small>
        </div>

        {completedResult ? (
          <div className="preview-box preview-box--success">
            <p className="card__label">Resultado salvo</p>
            <strong>{getSavedJobPrimaryValue(completedResult)}</strong>
            <small>{getSavedJobDifferenceLabel(completedResult)}</small>
            <div className="form__actions">
              <button type="button" className="btn" onClick={closeModal}>
                Fechar
              </button>
            </div>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Tempo real (hh:mm)</span>
              <input
                value={actualTime}
                onChange={(event) => setActualTime(event.target.value)}
                placeholder="14:42"
                inputMode="numeric"
                autoFocus
              />
              {fieldErrors.actualTime && <small className="field__error">{fieldErrors.actualTime}</small>}
            </label>

            <div className="preview-box">
              <p className="card__label">Diferença estimada × real</p>
              <strong>{differencePreview === null ? '—' : formatSignedHoursMinutes(differencePreview)}</strong>
              <small>
                {submittedActualTime === null
                  ? 'A diferença aparece quando o tempo real for válido.'
                  : `Real ${formatHoursMinutes(submittedActualTime)} · estimado ${formatHoursMinutes(currentJob.estimatedTime)}`}
              </small>
            </div>

            {formError && <p className="form__error" role="alert">{formError}</p>}

            <div className="form__actions">
              <button type="button" className="btn btn--secondary" onClick={closeModal}>
                Cancelar
              </button>
              <button type="submit" className="btn" disabled={completeJob.isPending}>
                {completeJob.isPending ? 'Salvando…' : 'Salvar resultado'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
