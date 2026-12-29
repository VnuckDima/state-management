export interface CartItem {
  id: number
  title: string
  price: number
  emoji: string
  quantity: number
}

export interface AddItemInput {
  id: number
  title: string
  price: number
  emoji: string
}
