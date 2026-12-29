import {
  selectPage,
  selectPageSize,
  selectTotalPages,
  useProductStore,
} from './productStore'

export interface PaginationInfo {
  page: number
  pageSize: number
  totalPages: number
  total: number
  from: number
  to: number
  canPrev: boolean
  canNext: boolean
  goTo: (page: number) => void
  next: () => void
  prev: () => void
}

export function usePagination(): PaginationInfo {
  const page = useProductStore(selectPage)
  const pageSize = useProductStore(selectPageSize)
  const totalPages = useProductStore(selectTotalPages)
  const total = useProductStore((state) => state.products.length)
  const setPage = useProductStore((state) => state.setPage)
  const nextPage = useProductStore((state) => state.nextPage)
  const prevPage = useProductStore((state) => state.prevPage)

  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  return {
    page,
    pageSize,
    totalPages,
    total,
    from,
    to,
    canPrev: page > 1,
    canNext: page < totalPages,
    goTo: setPage,
    next: nextPage,
    prev: prevPage,
  }
}
