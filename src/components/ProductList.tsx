import type { Product } from './data'

interface Props {
  products: Product[]
  onAdd: (product: Product) => void
}

function ProductList({ products, onAdd }: Props) {
  return (
    <section>
      <h2>Products</h2>
      {products.map((p) => (
        <div className="row" key={p.id}>
          <span>{p.name} (Rs {p.price})</span>
          <button onClick={() => onAdd(p)}>Add to cart</button>
        </div>
      ))}
    </section>
  )
}

export default ProductList