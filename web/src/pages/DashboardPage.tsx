import { useRate } from '../features/rate/useRate'
import { RateCard } from '../features/rate/RateCard'
import { getErrorMessage, toApiError } from '../shared/api/errors'

export function DashboardPage() {
  const rateQuery = useRate()
  const error = rateQuery.error ? getErrorMessage(toApiError(rateQuery.error)) : null

  return (
    <>
      <h1>Dashboard</h1>
      <p className="sub">Taxa atual e explicação do cálculo. Os trabalhos em fabricação entram nas próximas fatias.</p>
      <RateCard
        rate={rateQuery.data?.rate ?? null}
        quantity={rateQuery.data?.quantity ?? 0}
        isLoading={rateQuery.isPending}
        error={error}
      />
    </>
  )
}
