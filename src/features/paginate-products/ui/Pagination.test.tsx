import { PAGE_SIZE, useProductStore } from '@/entities/product'
import { products } from '@/entities/product/model/products'
import { LocaleProvider } from '@/shared/i18n'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { Pagination } from './Pagination'

const totalPages = Math.ceil(products.length / PAGE_SIZE)

function renderPagination() {
  return render(
    <LocaleProvider initialLocale="ru">
      <Pagination />
    </LocaleProvider>,
  )
}

describe('Pagination', () => {
  beforeEach(() => {
    useProductStore.setState({ products, page: 1, pageSize: PAGE_SIZE })
  })

  it('renders the status and range for the first page', () => {
    renderPagination()

    expect(screen.getByTestId('page-status')).toHaveTextContent(
      `Страница 1 из ${totalPages}`,
    )
    expect(screen.getByTestId('page-range')).toHaveTextContent(
      `Показано 1–${PAGE_SIZE} из ${products.length}`,
    )
  })

  it('disables the previous button on the first page', () => {
    renderPagination()

    expect(screen.getByTestId('page-prev')).toBeDisabled()
    expect(screen.getByTestId('page-next')).toBeEnabled()
  })

  it('advances to the next page when clicked', async () => {
    const user = userEvent.setup()
    renderPagination()

    await user.click(screen.getByTestId('page-next'))

    expect(useProductStore.getState().page).toBe(2)
    expect(screen.getByTestId('page-status')).toHaveTextContent('Страница 2')
    expect(screen.getByTestId('page-prev')).toBeEnabled()
  })

  it('disables the next button on the last page', () => {
    useProductStore.setState({ page: totalPages })
    renderPagination()

    expect(screen.getByTestId('page-next')).toBeDisabled()
  })

  it('renders nothing when there is a single page', () => {
    useProductStore.setState({ products: products.slice(0, PAGE_SIZE) })
    renderPagination()

    expect(screen.queryByTestId('page-status')).not.toBeInTheDocument()
  })
})
