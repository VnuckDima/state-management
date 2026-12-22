import { ProductCard, usePaginatedProducts } from "@/entities/product";
import { AddToCartButton } from "@/features/add-to-cart";
import { Pagination } from "@/features/paginate-products";
import { useI18n } from "@/shared/i18n";
import { SectionTitle } from "@/shared/ui";

export function ProductList() {
  const products = usePaginatedProducts();
  const { t } = useI18n();

  return (
    <section className="products" aria-label={t("catalog.aria")}>
      <SectionTitle>{t("catalog.title")}</SectionTitle>
      <div className="products__grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            to={`/product/${product.id}`}
            action={<AddToCartButton product={product} />}
          />
        ))}
      </div>
      <Pagination />
    </section>
  );
}
