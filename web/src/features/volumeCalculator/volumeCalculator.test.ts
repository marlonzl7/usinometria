import { describe, expect, it } from 'vitest'
import {
  calculateBoxVolume,
  calculateCylinderVolume,
  formatVolumeMm3,
  getBoxFormulaLabel,
  getCylinderFormulaLabel,
} from './volumeCalculator'

describe('volumeCalculator', () => {
  it('calcula volume de paralelepípedo', () => {
    expect(calculateBoxVolume({ length: 10, width: 20, height: 30 })).toBe(6000)
  })

  it('calcula volume de cilindro', () => {
    expect(calculateCylinderVolume({ diameter: 10, height: 30 })).toBeCloseTo(2356.19449, 5)
  })

  it('formata volume com 2 casas', () => {
    expect(formatVolumeMm3(2356.19449)).toBe('2.356,19')
  })

  it('explica as fórmulas', () => {
    expect(getBoxFormulaLabel()).toBe('Comprimento × largura × altura')
    expect(getCylinderFormulaLabel()).toBe('π × raio² × altura')
  })
})
