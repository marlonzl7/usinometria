import { describe, expect, it } from 'vitest'
import { getEstimatedJobLabel, getSavedJobDifferenceLabel, getSavedJobPrimaryValue } from './completeJobModalCopy'

describe('completeJobModalCopy', () => {
  const result = {
    actualTime: 1.3,
    difference: 0.18,
  } as never

  it('usa o label da estimativa', () => {
    expect(getEstimatedJobLabel()).toBe('Dados de trabalho (estimativa)')
  })

  it('mostra o tempo real como valor principal', () => {
    expect(getSavedJobPrimaryValue(result)).toBe('1h 18min')
  })

  it('mostra a diferença em destaque secundário', () => {
    expect(getSavedJobDifferenceLabel(result)).toBe('Diferença: +0h 11min')
  })
})
