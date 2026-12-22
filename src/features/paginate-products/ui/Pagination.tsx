import { usePagination } from '@/entities/product'
import { useI18n } from '@/shared/i18n'
import { Button } from '@/shared/ui'

export function Pagination() {
  const { t } = useI18n()
  const { page, totalPages, total, from, to, canPrev, canNext, next, prev } =
    usePagination()

  if (totalPages <= 1) {
    return null
  }

  return (
    <nav className="pagination" aria-label={t('pagination.aria')}>
      <Button
        onClick={prev}
        disabled={!canPrev}
        data-testid="page-prev"
        aria-label={t('pagination.prev')}
      >
        ‹ {t('pagination.prev')}
      </Button>
      <span className="pagination__status" data-testid="page-status">
        {t('pagination.status', { page, total: totalPages })}
      </span>
      <span className="pagination__range" data-testid="page-range">
        {t('pagination.range', { from, to, count: total })}
      </span>
      <Button
        onClick={next}
        disabled={!canNext}
        data-testid="page-next"
        aria-label={t('pagination.next')}
      >
        {t('pagination.next')} ›
      </Button>
    </nav>
  )
}
