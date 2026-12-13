import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { getErrorMessage, parseFieldErrors, toApiError } from '../../shared/api/errors'
import { formatHoursMinutes } from '../../shared/time'
import { VolumeCalculatorModal } from '../volumeCalculator/VolumeCalculatorModal'
import { useCreateJob } from './useCreateJob'
import { parseDecimalInput, validateJobName, validateJobVolume } from './jobValidation'

interface CreateJobModalProps {
  open: boolean
  rate: number | null
  onClose: () => void
}

interface FieldErrors {
  name?: string
  volume?: string
}

function calculatePreview(rate: number | null, volume: number | null): string | null {
  if (rate === null || volume === null || rate <= 0 || volume <= 0) return null
  return formatHoursMinutes(volume / rate)
}

export function CreateJobModal({ open, rate, onClose }: CreateJobModalProps) {
  const createJob = useCreateJob()
  const [name, setName] = useState('')
  const [volume, setVolume] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false)

  const parsedVolume = parseDecimalInput(volume)
  const preview = useMemo(() => calculatePreview(rate, parsedVolume), [rate, parsedVolume])

  if (!open) return null

  function resetForm() {
    setName('')
    setVolume('')
    setFieldErrors({})
    setFormError(null)
  }

  function closeModal() {
    resetForm()
    onClose()
  }

  function useCalculatedVolume(calculatedVolume: number) {
    setVolume(calculatedVolume.toFixed(2))
    setIsCalculatorOpen(false)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextFieldErrors: FieldErrors = {}
    const nameError = validateJobName(name)
    const volumeError = validateJobVolume(volume)

    if (nameError) nextFieldErrors.name = nameError
    if (volumeError) nextFieldErrors.volume = volumeError

    if (Object.keys(nextFieldErrors).length > 0 || parsedVolume === null) {
      setFieldErrors(nextFieldErrors)
      setFormError(null)
      return
    }

    setFieldErrors({})
    setFormError(null)

    try {
      await createJob.mutateAsync({
        name: name.trim(),
        volume: parsedVolume,
      })
      closeModal()
    } catch (error) {
      const apiError = toApiError(error)

      if (apiError.code === 'VALIDATION_ERROR' && apiError.details.length > 0) {
        const parsed = parseFieldErrors(apiError.details)
        setFieldErrors({
          name: parsed.fields.name,
          volume: parsed.fields.volume,
        })
        setFormError(parsed.general[0] ?? null)
        return
      }

      setFormError(getErrorMessage(apiError))
    }
  }

  return (
    <div className="modal-overlay" role="presentation" onClick={closeModal}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-job-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal__header">
          <div>
            <p className="card__label">Nova estimativa</p>
            <h2 id="create-job-title">Criar trabalho</h2>
          </div>
          <button type="button" className="icon-button" onClick={closeModal} aria-label="Fechar">
            ✕
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Nome da peça</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={150}
              autoFocus
            />
            {fieldErrors.name && <small className="field__error">{fieldErrors.name}</small>}
          </label>

          <label className="field">
            <span>Volume a remover (mm³)</span>
            <input
              value={volume}
              onChange={(event) => setVolume(event.target.value)}
              inputMode="decimal"
              placeholder="1500,00"
            />
            {fieldErrors.volume && <small className="field__error">{fieldErrors.volume}</small>}
          </label>

          <div className="form__actions form__actions--start">
            <button type="button" className="btn btn--secondary" onClick={() => setIsCalculatorOpen(true)}>
              Calcular volume
            </button>
          </div>

          <div className="preview-box">
            <p className="card__label">Prévia da estimativa</p>
            <strong>{preview ?? '—'}</strong>
            <small>
              {rate ? `Taxa atual: ${rate.toFixed(5)} mm³/h` : 'A prévia aparece quando houver taxa disponível.'}
            </small>
          </div>

          {formError && <p className="form__error" role="alert">{formError}</p>}

          <div className="form__actions">
            <button type="button" className="btn btn--secondary" onClick={closeModal}>
              Cancelar
            </button>
            <button type="submit" className="btn" disabled={createJob.isPending}>
              {createJob.isPending ? 'Criando…' : 'Criar estimativa'}
            </button>
          </div>
        </form>
        <VolumeCalculatorModal open={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} onUseVolume={useCalculatedVolume} />
      </div>
    </div>
  )
}
