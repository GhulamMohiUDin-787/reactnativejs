import type { CartItem } from '../data'

interface Props {
  items: CartItem[]
  onChangeQty: (id: number, amount: number) => void
  onClear: () => void
}

function Cart({ items, onChangeQty, onClear }: Props) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <section>
      <h2>Cart</h2>
      {items.length === 0 && <p>Cart khaali hai.</p>}

      {items.map((item) => (
        <div className="row" key={item.id}>
          <span>{item.name}</span>
          <button onClick={() => onChangeQty(item.id, -1)}>-</button>
          <b>{item.qty}</b>
          <button onClick={() => onChangeQty(item.id, 1)}>+</button>
        </div>
      ))}

      {items.length > 0 && (
        <>
          <h2>Total: Rs {total}</h2>
          <button onClick={onClear}>Clear cart</button>
        </>
      )}
    </section>
  )
}

export default Cart