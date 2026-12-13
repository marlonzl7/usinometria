import { describe, expect, it } from 'vitest'
import { formatHoursMinutesInput } from '../../shared/time'
import { calculateBoxVolume } from './volumeCalculator'

describe('volume calculator integration', () => {
  it('usa o volume calculado com 2 casas para preenchimento', () => {
    const volume = calculateBoxVolume({ length: 10, width: 20, height: 30 })
    expect(volume).toBe(6000)
    expect(volume.toFixed(2)).toBe('6000.00')
  })

  it('mantém compatibilidade com o fluxo de entrada numérica', () => {
    expect(formatHoursMinutesInput(14.7)).toBe('14:42')
  })
})
