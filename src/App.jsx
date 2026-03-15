import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import SearchPage from "./components/SearchPage";
import Login from "./pages/Login";
import AccountLogin from "./pages/Account";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ShopCard from "./components/ShopCard";
import { CartProvider } from "./context/CardContext";
import CartPage from "./pages/CartPage";

function App() {
  return (
    <>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Search" element={<SearchPage />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/AccountLogin" element={<AccountLogin />} />
            <Route path="/ForgotPassword" element={<ForgotPassword />} />
            <Route path="/ResetPassword" element={<ResetPassword />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/ShopCard" element={<ShopCard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </>
  );
}

export default App;
