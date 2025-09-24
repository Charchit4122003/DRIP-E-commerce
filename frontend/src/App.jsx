import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/register";
import Login from "./pages/login";
import Products from "./pages/products";
import Home from "./pages/home";
import SellerDashboard from "./pages/sellerdash";
import Cart from "./pages/cart";
import CouponDashboard from "./pages/coupondash";
import Checkout from "./pages/checkout";
import OrderSuccess from "./pages/orderSuccess";
import { CartProvider } from "./context/CartContext";
function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<Products />} />
          <Route path="/sellerdash" element={<SellerDashboard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/coupondash" element={<CouponDashboard />} />
          <Route path="/order-success/:id" element={<OrderSuccess />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
