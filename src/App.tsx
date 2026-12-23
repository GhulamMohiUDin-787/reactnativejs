 import { useState } from 'react'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import { products, type Product, type CartItem } from './data'
import './App.css'

function App() {
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = (product: Product) => {
    const found = cart.find((item) => item.id === product.id)
    if (found) changeQty(product.id, 1)
    else setCart([...cart, { ...product, qty: 1 }])
  }

  // amount: +1 ya -1. Qty 0 ho to item remove
  const changeQty = (id: number, amount: number) => {
    setCart(
      cart
        .map((item) => (item.id === id ? { ...item, qty: item.qty + amount } : item))
        .filter((item) => item.qty > 0),
    )
  }

  return (
    <main className="shop">
      <h1>My Shop</h1>
      <ProductList products={products} onAdd={addToCart} />
      <Cart items={cart} onChangeQty={changeQty} onClear={() => setCart([])} />
    </main>
  )
}

export default App