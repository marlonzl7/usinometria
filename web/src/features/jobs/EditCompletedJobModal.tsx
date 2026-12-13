import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { getErrorMessage, parseFieldErrors, toApiError } from '../../shared/api/errors'
import { calculateDifferenceHours, formatHoursMinutes, formatHoursMinutesInput, formatSignedHoursMinutes } from '../../shared/time'
import type { Job } from './jobsApi'
import { useUpdateCompletedJob } from './useUpdateCompletedJob'
import { parseActualTime, parseDecimalInput, validateActualTime, validateJobName, validateJobVolume } from './jobValidation'

interface EditCompletedJobModalProps {
  job: Job | null
  onClose: () => void
}

interface FieldErrors {
  name?: string
  volume?: string
  actualTime?: string
}

export function EditCompletedJobModal({ job, onClose }: EditCompletedJobModalProps) {
  const currentJob = job
  const updateJob = useUpdateCompletedJob()
  const [name, setName] = useState(currentJob?.name ?? '')
  const [volume, setVolume] = useState(currentJob ? String(currentJob.volume) : '')
  const [actualTime, setActualTime] = useState(
    currentJob?.actualTime === null || currentJob?.actualTime === undefined
      ? ''
      : formatHoursMinutesInput(currentJob.actualTime),
  )
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [saved, setSaved] = useState<Job | null>(null)

  const parsedVolume = parseDecimalInput(volume)
  const parsedActualTime = parseActualTime(actualTime)

  const differencePreview = useMemo(() => {
    if (!currentJob || parsedActualTime === null) return null
    return calculateDifferenceHours(parsedActualTime, currentJob.estimatedTime)
  }, [currentJob, parsedActualTime])

  if (!currentJob) return null

  const activeJob = currentJob

  function closeModal() {
    onClose()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextFieldErrors: FieldErrors = {}
    const nameError = validateJobName(name)
    const volumeError = validateJobVolume(volume)
    const actualTimeError = validateActualTime(actualTime)

    if (nameError) nextFieldErrors.name = nameError
    if (volumeError) nextFieldErrors.volume = volumeError
    if (actualTimeError) nextFieldErrors.actualTime = actualTimeError

    if (Object.keys(nextFieldErrors).length > 0 || parsedVolume === null || parsedActualTime === null) {
      setFieldErrors(nextFieldErrors)
      setFormError(null)
      return
    }

    setFieldErrors({})
    setFormError(null)

    try {
      const response = await updateJob.mutateAsync({
        id: activeJob.id,
        request: {
          name: name.trim(),
          volume: parsedVolume,
          actualTime: parsedActualTime,
        },
      })

      setSaved(response)
    } catch (error) {
      const apiError = toApiError(error)

      if (apiError.code === 'VALIDATION_ERROR' && apiError.details.length > 0) {
        const parsed = parseFieldErrors(apiError.details)
        setFieldErrors({
          name: parsed.fields.name,
          volume: parsed.fields.volume,
          actualTime: parsed.fields.actualTime,
        })
        setFormError(parsed.general[0] ?? null)
        return
      }

      setFormError(getErrorMessage(apiError))
    }
  }

  return (
    <div className="modal-overlay" role="presentation" onClick={closeModal}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="edit-completed-job-title" onClick={(event) => event.stopPropagation()}>
        <div className="modal__header">
          <div>
            <p className="card__label">Editar concluído</p>
            <h2 id="edit-completed-job-title">{activeJob.name}</h2>
          </div>
          <button type="button" className="icon-button" onClick={closeModal} aria-label="Fechar">✕</button>
        </div>

        {saved ? (
          <div className="preview-box preview-box--success">
            <p className="card__label">Alterações salvas</p>
            <strong>{formatSignedHoursMinutes(calculateDifferenceHours(saved.actualTime ?? 0, saved.estimatedTime))}</strong>
            <small>
              Real {saved.actualTime !== null ? formatHoursMinutes(saved.actualTime) : '—'} · estimado{' '}
              {formatHoursMinutes(saved.estimatedTime)}
            </small>
            <div className="form__actions">
              <button type="button" className="btn" onClick={closeModal}>Fechar</button>
            </div>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Nome da peça</span>
              <input value={name} onChange={(event) => setName(event.target.value)} maxLength={150} />
              {fieldErrors.name && <small className="field__error">{fieldErrors.name}</small>}
            </label>

            <label className="field">
              <span>Volume (mm³)</span>
              <input value={volume} onChange={(event) => setVolume(event.target.value)} inputMode="decimal" />
              {fieldErrors.volume && <small className="field__error">{fieldErrors.volume}</small>}
            </label>

            <label className="field">
              <span>Tempo real (hh:mm)</span>
              <input value={actualTime} onChange={(event) => setActualTime(event.target.value)} inputMode="numeric" />
              {fieldErrors.actualTime && <small className="field__error">{fieldErrors.actualTime}</small>}
            </label>

            <div className="preview-box">
              <p className="card__label">Diferença estimada × real</p>
              <strong>{differencePreview === null ? '—' : formatSignedHoursMinutes(differencePreview)}</strong>
              <small>
                {parsedActualTime === null
                  ? 'A diferença aparece quando o tempo real for válido.'
                  : `Real ${formatHoursMinutes(parsedActualTime)} · estimado ${formatHoursMinutes(activeJob.estimatedTime)}`}
              </small>
            </div>

            {formError && <p className="form__error" role="alert">{formError}</p>}

            <div className="form__actions">
              <button type="button" className="btn btn--secondary" onClick={closeModal}>Cancelar</button>
              <button type="submit" className="btn" disabled={updateJob.isPending}>{updateJob.isPending ? 'Salvando…' : 'Salvar alterações'}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
