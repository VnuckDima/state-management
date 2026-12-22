import { useMemo } from "react";
import type { LocalizedProduct } from "./types";
import { useLocalizedProducts } from "./useLocalizedProducts";

export function useLocalizedProduct(
  id: number | undefined,
): LocalizedProduct | undefined {
  const products = useLocalizedProducts();

  return useMemo(
    () => (id === undefined ? undefined : products.find((p) => p.id === id)),
    [products, id],
  );
}
