import { useCartStore } from '@/entities/cart'
import { PAGE_SIZE, useProductStore } from '@/entities/product'
import { products } from '@/entities/product/model/products'
import { LocaleProvider } from '@/shared/i18n'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { ProductList } from './ProductList'

function renderList() {
  return render(
    <LocaleProvider initialLocale="ru">
      <MemoryRouter>
        <ProductList />
      </MemoryRouter>
    </LocaleProvider>,
  )
}

describe('ProductList', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] })
    useProductStore.setState({ products, page: 1, pageSize: PAGE_SIZE })
  })

  it('renders the first page of the catalog', () => {
    renderList()

    expect(screen.getAllByTestId(/^product-\d+$/)).toHaveLength(PAGE_SIZE)
    expect(screen.getByText('Рюкзак Fjallraven')).toBeInTheDocument()
    expect(products.length).toBeGreaterThan(PAGE_SIZE)
  })

  it('adds the clicked product to the cart store', async () => {
    const user = userEvent.setup()
    renderList()

    await user.click(screen.getByTestId('add-3'))

    const { items } = useCartStore.getState()
    expect(items).toHaveLength(1)
    expect(items[0].id).toBe(3)
  })

  it('replaces the cart slice immutably when adding', async () => {
    const user = userEvent.setup()
    renderList()
    const before = useCartStore.getState().items

    await user.click(screen.getByTestId('add-1'))

    expect(useCartStore.getState().items).not.toBe(before)
  })

  it('shows the next page of products', async () => {
    const user = userEvent.setup()
    renderList()

    await user.click(screen.getByTestId('page-next'))

    expect(screen.queryByTestId('product-1')).not.toBeInTheDocument()
    expect(screen.getByTestId(`product-${PAGE_SIZE + 1}`)).toBeInTheDocument()
  })
})
