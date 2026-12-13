import { Navigate, Routes, Route, useParams } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Intention from "./pages/Intention";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmed from "./pages/OrderConfirmed";
import Philosophy from "./pages/Philosophy";
import Fabrics from "./pages/Fabrics";
import Journal from "./pages/Journal";
import Account from "./pages/Account";
import Help from "./pages/Help";
import SizeGuide from "./pages/SizeGuide";
import ShippingReturns from "./pages/ShippingReturns";
import Typography from "./pages/Typography";
import Placeholder from "./pages/Placeholder";
import Closet from "./pages/Closet";
import { FABRIC_ALIASES } from "./data";

// Old fabric links (/fabric/bamboo) land on that fabric's section of Our Fabrics.
function FabricRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/fabrics#${FABRIC_ALIASES[slug ?? ""] ?? slug}`} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/intention" element={<Intention />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmed" element={<OrderConfirmed />} />
        <Route path="/philosophy" element={<Philosophy />} />
        <Route path="/about" element={<Navigate to="/philosophy" replace />} />
        <Route path="/fabrics" element={<Fabrics />} />
        <Route path="/fabric/:slug" element={<FabricRedirect />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/closet" element={<Closet />} />
        <Route path="/account" element={<Account />} />
        <Route path="/help" element={<Help />} />
        <Route path="/size-guide" element={<SizeGuide />} />
        <Route path="/shipping-returns" element={<ShippingReturns />} />
        <Route path="/typography" element={<Typography />} />
        <Route path="/legal/:slug" element={<Placeholder title="Legal page" note="Privacy, terms and cookie pages come from Shopify policies in the real build." />} />
        <Route path="*" element={<Placeholder title="This page has moved on." note="The link may be old, or the page is still being made. The collection is one tap away." />} />
      </Route>
    </Routes>
  );
}
