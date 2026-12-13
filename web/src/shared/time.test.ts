import { describe, expect, it } from 'vitest'
import {
  calculateDifferenceHours,
  decimalHoursToMinutes,
  formatHoursMinutes,
  formatHoursMinutesInput,
  formatSignedHoursMinutes,
  minutesToDecimalHours,
  parseHoursMinutes,
} from './time'

describe('time helpers', () => {
  it('converte minutos para horas decimais', () => {
    expect(minutesToDecimalHours(42)).toBe(0.7)
    expect(minutesToDecimalHours(935)).toBe(15.58)
  })

  it('converte horas decimais para minutos', () => {
    expect(decimalHoursToMinutes(14.7)).toBe(882)
    expect(decimalHoursToMinutes(15.58)).toBe(935)
  })

  it('formata horas decimais como hh:mm', () => {
    expect(formatHoursMinutes(15.58)).toBe('15h 35min')
    expect(formatHoursMinutes(-0.5)).toBe('-0h 30min')
  })

  it('formata horas decimais com sinal', () => {
    expect(formatSignedHoursMinutes(0.88)).toBe('+0h 53min')
    expect(formatSignedHoursMinutes(-0.88)).toBe('-0h 53min')
  })

  it('formata horas decimais como hh:mm para input', () => {
    expect(formatHoursMinutesInput(14.7)).toBe('14:42')
    expect(formatHoursMinutesInput(1.08)).toBe('01:05')
  })

  it('calcula a diferença entre atual e estimado', () => {
    expect(calculateDifferenceHours(14.7, 15.58)).toBe(-0.88)
    expect(calculateDifferenceHours(15.58, 14.7)).toBe(0.88)
  })

  it('faz parse de hh:mm para horas decimais', () => {
    expect(parseHoursMinutes('14:42')).toBe(14.7)
    expect(parseHoursMinutes(' 15:35 ')).toBe(15.58)
  })

  it('aceita minutos com dois dígitos e rejeita entradas inválidas', () => {
    expect(parseHoursMinutes('1:05')).toBe(1.08)
    expect(parseHoursMinutes('14:99')).toBeNull()
    expect(parseHoursMinutes('abc')).toBeNull()
  })
})
