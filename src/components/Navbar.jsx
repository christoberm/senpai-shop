import { useEffect, useState } from "react";
import { FaLocationArrow, FaSearch, FaShoppingCart } from "react-icons/fa";
import { searchProducts } from "../service/api";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CardContext";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearch, setIsSearch] = useState("");
  const navigate = useNavigate();
  const { cart } = useCart();

  const [isLoginedIn, setIsLoginedIn] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const userData = localStorage.getItem("user");

    if (userData) {
      const user = JSON.parse(userData);
      setIsLoginedIn(user?.isLoginedIn || false);
    }
  }, []);

  useEffect(() => {
    const handlescroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handlescroll);
    return () => window.removeEventListener("scroll", handlescroll);
  }, []);

  const handleSearch = async () => {
    if (!isSearch.trim()) return;

    navigate(`/search?q=${encodeURIComponent(isSearch)}`);

    try {
      const products = await searchProducts(isSearch);
      console.log("Search results:", products);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    const userData = localStorage.getItem("user");

    if (userData) {
      const user = JSON.parse(userData);
      user.isLoginedIn = false;
      localStorage.setItem("user", JSON.stringify(user));
    }

    setIsLoginedIn(false);
  };

  const handleLogin = () => {
    navigate("/Login");
  };

  const handleShopCard = () => {
    const userData = localStorage.getItem("user");
    const user = JSON.parse(userData);

    if (user.isLoginedIn === false) {
      alert("Please login your account");
      navigate("/Login");
    } else {
      navigate("/shopcard");
    }
  };

  const handleLocation = () => {
    const userData = localStorage.getItem("user");
    const user = JSON.parse(userData);

    const addressData = JSON.parse(localStorage.getItem("addressData") || "{}");

    if (user.isLoginedIn === false) {
      alert("First Create login or create the account");
      navigate("/Login");
    } else if (addressData.isAddressIn === false) {
      navigate("/AddressPage");
    } else {
      navigate("/AddressConform");
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-gray-200 shadow-sm backdrop-blur bg-white/80"
          : "border-b border-transparent"
      }`}
    >
      <div className="flex justify-between px-5 py-3 items-center">
        <div
          className="text-blue-500 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <h1 className="text-xl md:text-3xl font-bold hover:[text-shadow:2px_2px_6px_rgba(0,0,225,0.5)]">
            SenpaiShop
          </h1>
        </div>

        <div className="relative group">
          <button onClick={handleSearch}>
            <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500" />
          </button>

          <input
            className="bg-white rounded-2xl pr-10 pl-4 py-2 w-0 md:w-72 opacity-0 md:opacity-100 group-hover:opacity-100 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search..."
            value={isSearch}
            onChange={(e) => setIsSearch(e.target.value)}
            type="text"
          />
        </div>

        <div
          onClick={() => {
            handleLocation();
          }}
          className="flex items-center hover:text-blue-500 cursor-pointer transition-all duration-500 relative"
        >
          <FaLocationArrow className="px-1 text-3xl" />{" "}
          <span className="text-xl">Address</span>
        </div>

        <div className="flex items-center">
          <div
            onClick={handleShopCard}
            className="flex items-center hover:text-blue-500 cursor-pointer transition-all duration-500 relative"
          >
            <FaShoppingCart className="px-1 text-3xl" />

            {totalItems > 0 && (
              <span className="absolute -top-2 right-0 bg-red-500 text-white text-xs px-1 rounded-full">
                {totalItems}
              </span>
            )}

            <p className="px-1 pb-1 hidden md:block text-2xl">cart</p>
          </div>

          {isLoginedIn ? (
            <button
              onClick={handleLogout}
              className="text-white bg-red-500 px-5 py-2 rounded hover:bg-red-400 ml-4"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={handleLogin}
              className="text-white bg-blue-500 px-5 py-2 rounded hover:bg-blue-400 ml-4"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
