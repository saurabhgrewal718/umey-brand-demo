import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmed from "./pages/OrderConfirmed";
import About from "./pages/About";
import Help from "./pages/Help";
import Fabric from "./pages/Fabric";
import Placeholder from "./pages/Placeholder";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmed" element={<OrderConfirmed />} />
        <Route path="/about" element={<About />} />
        <Route path="/help" element={<Help />} />
        <Route path="/fabric/:slug" element={<Fabric />} />
        <Route path="/meditation" element={<Placeholder title="Meditation" note="Not designed yet. Confirm with the client whether this page is in the first release." />} />
        <Route path="/journal" element={<Placeholder title="Journal" note="Not designed yet. Confirm with the client whether a journal is in the first release." />} />
        <Route path="/account" element={<Placeholder title="Account" note="Handled by Shopify customer accounts in the real build." />} />
        <Route path="/legal/:slug" element={<Placeholder title="Legal page" note="Privacy, terms and cookie pages come from Shopify policies in the real build." />} />
        <Route path="*" element={<Placeholder title="Page not found" note="This link is not part of the demo flow." />} />
      </Route>
    </Routes>
  );
}
