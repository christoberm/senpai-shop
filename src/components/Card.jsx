import { useEffect, useState } from "react";
import { getProducts } from "../service/api";
import { FaShoppingBag, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CardContext";
import { useNavigate } from "react-router-dom";
import ProductDetails from "./ProductDetails";

function Card() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [saveId, setSaveId] = useState();
  const [isLoginedIn, setIsLoginedIn] = useState(false);

  const { cart, addToCart, removeFromCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const userData = localStorage.getItem("user");

    if (userData) {
      const user = JSON.parse(userData);
      setIsLoginedIn(user?.isLoginedIn || false);
    }
  }, []);

  const handleCart = (product) => {
    const userData = JSON.parse(localStorage.getItem("user"));
    const exist = cart.find((item) => item.id === product.id);

    if (!userData || !userData.isLoginedIn) {
      alert("Please login or create an account first");
      navigate("/Login");
      return;
    }

    if (exist) {
      removeFromCart(product.id);
    } else {
      addToCart(product);
    }
  };

  const handleBuyPdt = (title, id, thumbnail, category, description) => {
    const userData = localStorage.getItem("user");
    const user = JSON.parse(userData);

    if (user.isLoginedIn === false) {
      window.alert("Please create or login before the buying the product");
      navigate("/Login");
    } else {
      navigate(
        `/BuyProduct/${title}/${id}/${thumbnail}/${category}/${description}`,
      );
    }
  };

  const handlePdtDetails = (title, id, thumbnail, category, description) => {
    navigate(
      `/ProductDetails/${title}/${id}/${thumbnail}/${category}/${description}`,
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <div className="flex flex-wrap justify-center gap-8">
        {products.map((product) => {
          const exist = cart.find((item) => item.id === product.id);

          return (
            <div
              key={product.id}
              className="w-72 bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              {/* Cart Button */}
              <div className="flex justify-end p-3">
                <button
                  onClick={() => handleCart(product)}
                  className={`text-2xl transition-all duration-300 ${
                    exist
                      ? "text-blue-500"
                      : "text-gray-500 hover:text-blue-500"
                  }`}
                >
                  <FaShoppingCart />
                </button>
              </div>

              {/* Product Image */}
              <div className="px-4 cursor-pointer">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-48 object-contain hover:scale-105 transition duration-300"
                  onClick={() =>
                    handlePdtDetails(
                      product.title,
                      product.id,
                      product.url,
                      product.category,
                      product.description,
                    )
                  }
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 min-h-[56px]">
                  {product.title}
                </h3>

                <p className="text-2xl font-bold text-green-600 mt-2">
                  ${product.price}
                </p>

                <p className="text-sm text-gray-500 mt-1">{product.category}</p>

                {/* Buy Button */}
                <div
                  onClick={() =>
                    handleBuyPdt(
                      product.title,
                      product.id,
                      product.url,
                      product.category,
                      product.description,
                    )
                  }
                  className="mt-4 flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl cursor-pointer hover:bg-blue-700 transition-all duration-300"
                >
                  <FaShoppingBag />
                  <p className="font-medium">Buy Now</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Card;
