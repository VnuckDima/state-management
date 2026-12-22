import { AppRoutes } from "@/app/routes";
import "@/app/styles/index.css";
import { ThemeProvider } from "@/features/toggle-theme";
import { LocaleProvider } from "@/shared/i18n";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LocaleProvider>
      <ThemeProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ThemeProvider>
    </LocaleProvider>
  </StrictMode>,
);
