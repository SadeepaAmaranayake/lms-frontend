import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import LanguageProvider from "./i18n/LanguageProvider.jsx";
import { applySavedBrandTheme } from "./lib/brandTheme";
import "./index.css";

applySavedBrandTheme();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </LanguageProvider>
  </StrictMode>,
);
