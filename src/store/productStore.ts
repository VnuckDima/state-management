import { create } from 'zustand'
import { products as initialProducts } from '../data/products'
import type { Product } from '../types'

export interface ProductState {
  products: Product[]
  setProducts: (products: Product[]) => void
}

export const useProductStore = create<ProductState>()((set) => ({
  products: initialProducts,
  setProducts: (products) => set({ products }),
}))

export const selectProducts = (state: ProductState): Product[] => state.products
