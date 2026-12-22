import {
  ProductCard,
  selectProducts,
  useProductStore,
} from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'
import { SectionTitle } from '@/shared/ui'

export function ProductList() {
  const products = useProductStore(selectProducts)

  return (
    <section className="products" aria-label="Каталог товаров">
      <SectionTitle>Каталог</SectionTitle>
      <div className="products__grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            action={<AddToCartButton product={product} />}
          />
        ))}
      </div>
    </section>
  )
}
