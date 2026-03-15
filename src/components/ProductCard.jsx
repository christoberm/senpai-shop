import { useEffect, useState } from "react";
import { getProducts } from "../service/api";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";

function Card() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
    };

    fetchProducts();
  }, []);

  return (
    <div className="flex flex-wrap gap-8 px-16">
      {products.map((product) => (
        <div
          key={product.id}
          className="shadow-xl px-4 py-4 rounded-2xl w-64"
        >
          <button onClick={() => addToCart(product)}>
            <FaShoppingCart />
          </button>

          <img src={product.thumbnail} alt={product.title} />

          <h3>{product.title}</h3>

          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Card;