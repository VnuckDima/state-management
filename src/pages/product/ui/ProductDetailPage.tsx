import { useLocalizedProduct } from "@/entities/product";
import { AddToCartButton } from "@/features/add-to-cart";
import { useI18n } from "@/shared/i18n";
import { Price, SectionTitle } from "@/shared/ui";
import { Link, useParams } from "react-router-dom";

export function ProductDetailPage() {
  const { id } = useParams();
  const { t } = useI18n();
  const product = useLocalizedProduct(
    id === undefined ? undefined : Number(id),
  );

  if (!product) {
    return (
      <section
        className="product-detail product-detail--empty"
        aria-label={t("product.detailAria")}
        data-testid="product-not-found"
      >
        <SectionTitle>{t("product.notFound")}</SectionTitle>
        <p className="product-detail__desc">{t("product.notFoundText")}</p>
        <Link to="/" className="btn" data-testid="product-back">
          {t("product.back")}
        </Link>
      </section>
    );
  }

  return (
    <article
      className="product-detail"
      aria-label={t("product.detailAria")}
      data-testid={`product-detail-${product.id}`}
    >
      <div className="product-detail__emoji" aria-hidden="true">
        {product.emoji}
      </div>
      <div className="product-detail__body">
        <SectionTitle>{product.title}</SectionTitle>
        <p className="product-detail__desc">{product.description}</p>
        <dl className="product-detail__specs">
          <div className="product-detail__spec">
            <dt>{t("product.category")}</dt>
            <dd>{product.category}</dd>
          </div>
          <div className="product-detail__spec">
            <dt>{t("product.price")}</dt>
            <dd>
              <Price value={product.price} />
            </dd>
          </div>
          <div className="product-detail__spec">
            <dt>{t("product.sku")}</dt>
            <dd>#{product.id}</dd>
          </div>
        </dl>
        <div className="product-detail__actions">
          <AddToCartButton product={product} />
          <Link to="/" className="btn" data-testid="product-back">
            {t("product.back")}
          </Link>
        </div>
      </div>
    </article>
  );
}
