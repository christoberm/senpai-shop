import { useEffect, useState } from "react";
import { getProducts } from "../service/api";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CardContext";
import { useNavigate } from "react-router-dom";

function Card() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const { cart, addToCart, removeFromCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
    };

    fetchProducts();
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

  return (
    <div className="flex flex-wrap gap-8 px-16">
      {products.map((product) => {
        const exist = cart.find((item) => item.id === product.id);

        return (
          <div key={product.id} className="shadow-xl p-4 w-64">
            <button
              onClick={() => handleCart(product)}
              className={`text-xl ${exist ? "text-blue-500" : "text-black"}`}
            >
              <FaShoppingCart />
            </button>

            <img src={product.thumbnail} alt={product.title} />

            <h3>{product.title}</h3>

            <p>${product.price}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Card;
