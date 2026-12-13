type JobFilter = 'IN_PROGRESS' | 'CANCELED'

interface JobsFiltersProps {
  value: JobFilter
  onChange: (value: JobFilter) => void
}

export function JobsFilters({ value, onChange }: JobsFiltersProps) {
  return (
    <div className="filters" role="tablist" aria-label="Filtro de trabalhos">
      <button type="button" className={value === 'IN_PROGRESS' ? 'filter active' : 'filter'} onClick={() => onChange('IN_PROGRESS')}>
        Em fabricação
      </button>
      <button type="button" className={value === 'CANCELED' ? 'filter active' : 'filter'} onClick={() => onChange('CANCELED')}>
        Cancelados
      </button>
    </div>
  )
}
