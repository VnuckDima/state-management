import { create } from 'zustand'
import { products as initialProducts } from './products'
import type { Product } from './types'

export const PAGE_SIZE = 12

export interface ProductState {
  products: Product[]
  page: number
  pageSize: number
  setProducts: (products: Product[]) => void
  setPage: (page: number) => void
  nextPage: () => void
  prevPage: () => void
}

const computeTotalPages = (total: number, pageSize: number): number =>
  Math.max(1, Math.ceil(total / pageSize))

export const useProductStore = create<ProductState>()((set) => ({
  products: initialProducts,
  page: 1,
  pageSize: PAGE_SIZE,
  setProducts: (products) => set({ products, page: 1 }),
  setPage: (page) =>
    set((state) => {
      const totalPages = computeTotalPages(
        state.products.length,
        state.pageSize,
      )
      const clamped = Math.min(Math.max(1, Math.trunc(page)), totalPages)
      return clamped === state.page ? state : { page: clamped }
    }),
  nextPage: () =>
    set((state) => {
      const totalPages = computeTotalPages(
        state.products.length,
        state.pageSize,
      )
      return state.page < totalPages ? { page: state.page + 1 } : state
    }),
  prevPage: () =>
    set((state) => (state.page > 1 ? { page: state.page - 1 } : state)),
}))

export const selectProducts = (state: ProductState): Product[] => state.products

export const selectPage = (state: ProductState): number => state.page

export const selectPageSize = (state: ProductState): number => state.pageSize

export const selectTotalPages = (state: ProductState): number =>
  computeTotalPages(state.products.length, state.pageSize)
