import { useCartStore } from '@/entities/cart'
import { products } from '@/entities/product/model/products'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { ProductList } from './ProductList'

describe('ProductList', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] })
  })

  it('renders every product from the catalog', () => {
    render(<ProductList />)

    expect(screen.getAllByTestId(/^product-/)).toHaveLength(products.length)
    expect(screen.getByText('Fjallraven Backpack')).toBeInTheDocument()
  })

  it('adds the clicked product to the cart store', async () => {
    const user = userEvent.setup()
    render(<ProductList />)

    await user.click(screen.getByTestId('add-3'))

    const { items } = useCartStore.getState()
    expect(items).toHaveLength(1)
    expect(items[0].id).toBe(3)
  })

  it('replaces the cart slice immutably when adding', async () => {
    const user = userEvent.setup()
    render(<ProductList />)
    const before = useCartStore.getState().items

    await user.click(screen.getByTestId('add-1'))

    expect(useCartStore.getState().items).not.toBe(before)
  })
})
