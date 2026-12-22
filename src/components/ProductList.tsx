import { selectProducts, useProductStore } from '../store/productStore'
import { ProductCard } from './ProductCard'

export function ProductList() {
  const products = useProductStore(selectProducts)

  return (
    <section className="products" aria-label="Каталог товаров">
      <h2 className="section-title">Каталог</h2>
      <div className="products__grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
