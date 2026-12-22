import { beforeEach, describe, expect, it } from 'vitest'
import type { Product } from '../types'
import { selectCartCount, selectCartTotal, useCartStore } from './cartStore'

const product: Product = {
  id: 1,
  title: 'Test Product',
  price: 10,
  description: 'desc',
  category: 'test',
  emoji: '📦',
}

const secondProduct: Product = {
  id: 2,
  title: 'Second Product',
  price: 5.5,
  description: 'desc',
  category: 'test',
  emoji: '🎁',
}

describe('cartStore', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] })
    window.localStorage.clear()
  })

  it('adds a new product to the cart', () => {
    useCartStore.getState().addItem(product)

    const { items } = useCartStore.getState()
    expect(items).toHaveLength(1)
    expect(items[0]).toMatchObject({ id: 1, quantity: 1, price: 10 })
  })

  it('increments quantity when adding an existing product', () => {
    useCartStore.getState().addItem(product)
    useCartStore.getState().addItem(product)

    expect(useCartStore.getState().items[0].quantity).toBe(2)
  })

  it('increments and decrements quantity', () => {
    useCartStore.getState().addItem(product)

    useCartStore.getState().increment(1)
    expect(useCartStore.getState().items[0].quantity).toBe(2)

    useCartStore.getState().decrement(1)
    expect(useCartStore.getState().items[0].quantity).toBe(1)
  })

  it('removes the item when decremented below 1', () => {
    useCartStore.getState().addItem(product)
    useCartStore.getState().decrement(1)

    expect(useCartStore.getState().items).toHaveLength(0)
  })

  it('sets a quantity and clamps to at least 1', () => {
    useCartStore.getState().addItem(product)

    useCartStore.getState().setQuantity(1, 5)
    expect(useCartStore.getState().items[0].quantity).toBe(5)

    useCartStore.getState().setQuantity(1, 0)
    expect(useCartStore.getState().items[0].quantity).toBe(1)
  })

  it('removes an item explicitly', () => {
    useCartStore.getState().addItem(product)
    useCartStore.getState().addItem(secondProduct)

    useCartStore.getState().removeItem(1)

    const { items } = useCartStore.getState()
    expect(items).toHaveLength(1)
    expect(items[0].id).toBe(2)
  })

  it('clears the cart', () => {
    useCartStore.getState().addItem(product)
    useCartStore.getState().addItem(secondProduct)

    useCartStore.getState().clear()

    expect(useCartStore.getState().items).toHaveLength(0)
  })

  it('computes count and total via selectors', () => {
    useCartStore.getState().addItem(product)
    useCartStore.getState().addItem(product)
    useCartStore.getState().addItem(secondProduct)

    const state = useCartStore.getState()
    expect(selectCartCount(state)).toBe(3)
    expect(selectCartTotal(state)).toBeCloseTo(25.5)
  })

  it('does not mutate previous state objects (immutability)', () => {
    useCartStore.getState().addItem(product)
    const before = useCartStore.getState().items

    useCartStore.getState().addItem(secondProduct)
    const after = useCartStore.getState().items

    expect(before).not.toBe(after)
    expect(before).toHaveLength(1)
  })

  it('persists items to localStorage', () => {
    useCartStore.getState().addItem(product)

    const raw = window.localStorage.getItem('mini-shop-cart')
    expect(raw).not.toBeNull()
    expect(raw).toContain('"id":1')
  })
})
