    export interface Product {
  id: number
  name: string
  price: number
}

export interface CartItem extends Product {
  qty: number
}

export const products: Product[] = [
  { id: 1, name: 'Mouse', price: 1200 },
  { id: 2, name: 'Keyboard', price: 2500 },
  { id: 3, name: 'Headphones', price: 3000 },
]