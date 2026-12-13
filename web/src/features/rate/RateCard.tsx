import { formatQuantity, formatRate } from './rateFormat'

export interface RateCardProps {
  rate: number | null
  quantity: number
  isLoading: boolean
  error: string | null
}

function quantityLabel(quantity: number): string {
  return quantity === 1 ? '1 trabalho concluído' : `${formatQuantity(quantity)} trabalhos concluídos`
}

export function RateCard({ rate, quantity, isLoading, error }: RateCardProps) {
  return (
    <section className="card rate-card" aria-labelledby="rate-card-title">
      <div className="rate-card__header">
        <div>
          <p className="card__label">Taxa atual de fabricação</p>
          <h2 id="rate-card-title">Taxa atual</h2>
        </div>
      </div>

      {isLoading ? (
        <p className="rate-card__state">Carregando taxa atual…</p>
      ) : error ? (
        <p className="rate-card__state rate-card__state--error" role="alert">
          {error}
        </p>
      ) : rate === null || quantity === 0 ? (
        <div className="rate-card__empty">
          <p className="rate-card__value rate-card__value--empty">—</p>
          <p className="rate-card__state">
            Ainda não há trabalhos concluídos.
          </p>
          <p className="rate-card__hint">A taxa aparecerá após o primeiro trabalho concluído.</p>
        </div>
      ) : (
        <div className="rate-card__value-block">
          <p className="rate-card__value">{formatRate(rate)} mm³/h</p>
          <p className="rate-card__quantity">Baseada em {quantityLabel(quantity)}</p>
          <p className="rate-card__hint">
            Tempo estimado = volume ÷ taxa. A taxa vem da soma dos volumes concluídos dividida pela soma dos tempos reais.
          </p>
        </div>
      )}
    </section>
  )
}
