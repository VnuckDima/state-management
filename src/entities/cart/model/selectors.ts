import type { CartState } from './cartStore'
import type { CartItem } from './types'

export const selectCartItems = (state: CartState): CartItem[] => state.items

export const selectCartCount = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.quantity, 0)

export const selectCartTotal = (state: CartState): number =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
