import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RateCard } from './RateCard'
import { formatRate } from './rateFormat'

describe('formatRate', () => {
  it('trunca para duas casas decimais sem arredondar', () => {
    expect(formatRate(96.259)).toBe('96,25')
    expect(formatRate(96.2)).toBe('96,20')
  })

  it('retorna um traço quando não há taxa', () => {
    expect(formatRate(null)).toBe('—')
  })
})

describe('RateCard', () => {
  it('mostra estado vazio quando não há histórico', () => {
    const html = renderToStaticMarkup(
      <RateCard rate={null} quantity={0} isLoading={false} error={null} />,
    )

    expect(html).toContain('Ainda não há trabalhos concluídos')
    expect(html).toContain('A taxa aparecerá após o primeiro trabalho concluído.')
  })

  it('mostra a taxa e a quantidade quando há dados', () => {
    const html = renderToStaticMarkup(
      <RateCard rate={96.25} quantity={18} isLoading={false} error={null} />,
    )

    expect(html).toContain('96,25 mm³/h')
    expect(html).toContain('Baseada em 18 trabalhos concluídos')
  })

  it('mostra estado de carregamento', () => {
    const html = renderToStaticMarkup(
      <RateCard rate={null} quantity={0} isLoading error={null} />,
    )

    expect(html).toContain('Carregando taxa atual')
  })

  it('mostra erro amigável', () => {
    const html = renderToStaticMarkup(
      <RateCard rate={null} quantity={0} isLoading={false} error="Sem conexão" />,
    )

    expect(html).toContain('Sem conexão')
  })
})
