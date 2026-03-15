import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CardContext";

function ShopCard() {

  const { cart, removeFromCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="bg-black h-full">
        <p className="text-2xl p-30 text-white font-bold text-center">
          No product found
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-8 p-10">
      {cart.map((product) => (
        <div
          key={product.id}
          className="shadow-xl px-4 py-4 rounded-2xl w-64"
        >
          <button
            onClick={() => removeFromCart(product.id)}
            className="text-xl text-blue-500"
          >
            <FaShoppingCart />
          </button>

          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-64"
          />

          <h3 className="text-gray-500">{product.title}</h3>

          <p>{product.price} $</p>
        </div>
      ))}
    </div>
  );
}

export default ShopCard;