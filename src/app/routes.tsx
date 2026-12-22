import { AboutPage } from "@/pages/about";
import { CatalogPage } from "@/pages/catalog";
import { ProductDetailPage } from "@/pages/product";
import { Route, Routes } from "react-router-dom";
import App from "./App";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<App />}>
        <Route index element={<CatalogPage />} />
        <Route path="product/:id" element={<ProductDetailPage />} />
        <Route path="about" element={<AboutPage />} />
      </Route>
    </Routes>
  );
}
