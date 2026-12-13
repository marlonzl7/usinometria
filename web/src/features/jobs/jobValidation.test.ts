import { describe, expect, it } from 'vitest'
import {
  parseActualTime,
  parseDecimalInput,
  sanitizeDecimalInput,
  validateActualTime,
  validateJobName,
  validateJobVolume,
} from './jobValidation'

describe('jobValidation', () => {
  it('sanitiza vírgula decimal', () => {
    expect(sanitizeDecimalInput(' 1,50 ')).toBe('1.50')
  })

  it('valida nome da peça', () => {
    expect(validateJobName('')).toBe('é obrigatório')
    expect(validateJobName('   ')).toBe('é obrigatório')
    expect(validateJobName('Peça ok')).toBeNull()
    expect(validateJobName('a'.repeat(151))).toBe('deve ter no máximo 150 caracteres')
  })

  it('valida volume', () => {
    expect(validateJobVolume('')).toBe('é obrigatório')
    expect(validateJobVolume('0')).toBe('deve ser maior que zero')
    expect(validateJobVolume('-1')).toBe('deve ser maior que zero')
    expect(validateJobVolume('1500.123')).toBe('deve ter no máximo 10 dígitos inteiros e 2 casas decimais')
    expect(validateJobVolume('12345678901')).toBe('deve ter no máximo 10 dígitos inteiros e 2 casas decimais')
    expect(validateJobVolume('1500,12')).toBeNull()
  })

  it('faz parse de volume', () => {
    expect(parseDecimalInput('1500,12')).toBe(1500.12)
    expect(parseDecimalInput('')).toBeNull()
  })

  it('valida o tempo real em hh:mm', () => {
    expect(validateActualTime('')).toBe('é obrigatório')
    expect(validateActualTime('14')).toBe('use o formato hh:mm')
    expect(validateActualTime('14:99')).toBe('use o formato hh:mm')
    expect(validateActualTime('14:42')).toBeNull()
  })

  it('faz parse do tempo real em hh:mm', () => {
    expect(parseActualTime('14:42')).toBe(14.7)
    expect(parseActualTime('0:30')).toBe(0.5)
  })
})
