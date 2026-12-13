import { useMemo, useState } from 'react'
import {
  calculateBoxVolume,
  calculateCylinderVolume,
  formatVolumeMm3,
  getBoxFormulaLabel,
  getCylinderFormulaLabel,
  type VolumeShape,
} from './volumeCalculator'

interface VolumeCalculatorModalProps {
  open: boolean
  onClose: () => void
  onUseVolume: (volume: number) => void
}

export function VolumeCalculatorModal({ open, onClose, onUseVolume }: VolumeCalculatorModalProps) {
  const [shape, setShape] = useState<VolumeShape>('BOX')
  const [length, setLength] = useState('')
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [diameter, setDiameter] = useState('')

  const parsedLength = Number(length)
  const parsedWidth = Number(width)
  const parsedHeight = Number(height)
  const parsedDiameter = Number(diameter)

  const volume = useMemo(() => {
    if (shape === 'BOX') {
      if (![parsedLength, parsedWidth, parsedHeight].every(Number.isFinite)) return null
      if (parsedLength <= 0 || parsedWidth <= 0 || parsedHeight <= 0) return null
      return calculateBoxVolume({ length: parsedLength, width: parsedWidth, height: parsedHeight })
    }

    if (!Number.isFinite(parsedDiameter) || !Number.isFinite(parsedHeight)) return null
    if (parsedDiameter <= 0 || parsedHeight <= 0) return null
    return calculateCylinderVolume({ diameter: parsedDiameter, height: parsedHeight })
  }, [shape, parsedDiameter, parsedHeight, parsedLength, parsedWidth])

  if (!open) return null

  function resetAndClose() {
    onClose()
  }

  return (
    <div className="modal-overlay" role="presentation" onClick={resetAndClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="volume-calculator-title" onClick={(event) => event.stopPropagation()}>
        <div className="modal__header">
          <div>
            <p className="card__label">Calcular volume</p>
            <h2 id="volume-calculator-title">Calculadora de volume</h2>
          </div>
          <button type="button" className="icon-button" onClick={resetAndClose} aria-label="Fechar">✕</button>
        </div>

        <div className="filters">
          <button type="button" className={shape === 'BOX' ? 'filter active' : 'filter'} onClick={() => setShape('BOX')}>
            Paralelepípedo
          </button>
          <button type="button" className={shape === 'CYLINDER' ? 'filter active' : 'filter'} onClick={() => setShape('CYLINDER')}>
            Cilindro
          </button>
        </div>

        <p className="sub">Todas as medidas em mm.</p>
        <p className="sub">{shape === 'BOX' ? getBoxFormulaLabel() : getCylinderFormulaLabel()}</p>

        <div className="form">
          {shape === 'BOX' ? (
            <>
              <label className="field"><span>Comprimento (mm)</span><input value={length} onChange={(e) => setLength(e.target.value)} inputMode="decimal" /></label>
              <label className="field"><span>Largura (mm)</span><input value={width} onChange={(e) => setWidth(e.target.value)} inputMode="decimal" /></label>
              <label className="field"><span>Altura (mm)</span><input value={height} onChange={(e) => setHeight(e.target.value)} inputMode="decimal" /></label>
            </>
          ) : (
            <>
              <label className="field"><span>Diâmetro (mm)</span><input value={diameter} onChange={(e) => setDiameter(e.target.value)} inputMode="decimal" /></label>
              <label className="field"><span>Altura (mm)</span><input value={height} onChange={(e) => setHeight(e.target.value)} inputMode="decimal" /></label>
            </>
          )}

          <div className="preview-box">
            <p className="card__label">Volume calculado</p>
            <strong>{volume === null ? 'Preencha as medidas para calcular' : `${formatVolumeMm3(volume)} mm³`}</strong>
            <small>Precisão de exibição: 2 casas decimais.</small>
          </div>

          <div className="form__actions">
            <button type="button" className="btn btn--secondary" onClick={resetAndClose}>Cancelar</button>
            <button type="button" className="btn" disabled={volume === null} onClick={() => volume !== null && onUseVolume(volume)}>
              Usar este volume
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
