import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource-variable/plus-jakarta-sans";
import App from "./App";
import { CartProvider } from "./cart";
import { ClosetProvider } from "./closet";
import { I18nProvider } from "./i18n";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <I18nProvider>
        <CartProvider>
          <ClosetProvider>
            <App />
          </ClosetProvider>
        </CartProvider>
      </I18nProvider>
    </HashRouter>
  </React.StrictMode>
);
