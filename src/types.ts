export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  emoji: string
}

export interface CartItem {
  id: number
  title: string
  price: number
  emoji: string
  quantity: number
}

export type Theme = 'light' | 'dark'
