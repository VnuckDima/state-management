import { beforeEach, describe, expect, it } from 'vitest'
import {
  PAGE_SIZE,
  selectPage,
  selectTotalPages,
  useProductStore,
} from './productStore'
import { products } from './products'

describe('productStore pagination', () => {
  beforeEach(() => {
    useProductStore.setState({ products, page: 1, pageSize: PAGE_SIZE })
  })

  it('starts on the first page', () => {
    expect(selectPage(useProductStore.getState())).toBe(1)
  })

  it('computes the total number of pages from the catalog size', () => {
    const totalPages = selectTotalPages(useProductStore.getState())

    expect(totalPages).toBe(Math.ceil(products.length / PAGE_SIZE))
  })

  it('advances to the next page and clamps at the last one', () => {
    useProductStore.getState().nextPage()
    expect(useProductStore.getState().page).toBe(2)

    const totalPages = selectTotalPages(useProductStore.getState())
    useProductStore.setState({ page: totalPages })
    useProductStore.getState().nextPage()
    expect(useProductStore.getState().page).toBe(totalPages)
  })

  it('does not go before the first page', () => {
    useProductStore.getState().prevPage()

    expect(useProductStore.getState().page).toBe(1)
  })

  it('clamps setPage into the valid range', () => {
    useProductStore.getState().setPage(999)
    expect(useProductStore.getState().page).toBe(
      selectTotalPages(useProductStore.getState()),
    )

    useProductStore.getState().setPage(-5)
    expect(useProductStore.getState().page).toBe(1)
  })

  it('resets to the first page when products are replaced', () => {
    useProductStore.getState().setPage(2)
    useProductStore.getState().setProducts(products)

    expect(useProductStore.getState().page).toBe(1)
  })

  it('keeps the same state object when the page does not change', () => {
    const before = useProductStore.getState()

    before.setPage(1)

    expect(useProductStore.getState()).toBe(before)
  })
})
