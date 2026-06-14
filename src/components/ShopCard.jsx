import { FaShoppingBag, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CardContext";
import { useNavigate } from "react-router-dom";

function ShopCard() {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-4xl font-bold text-red-600">
          No Product Found
        </p>
      </div>
    );
  }

  const handlePdtDetails = (title, id, thumbnail, category, description) => {
    navigate(
      `/ProductDetails/${title}/${id}/${thumbnail}/${category}/${description}`
    );
  };

  const handleBuyPdt = (title, id, thumbnail, category, description) => {
    navigate(
      `/BuyProduct/${title}/${id}/${thumbnail}/${category}/${description}`
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-8">
      <div className="flex flex-wrap justify-center gap-8">
        {cart.map((product) => (
          <div
            key={product.id}
            className="w-72 bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
          >
            {/* Cart Remove Button */}
            <div className="flex justify-end p-3">
              <button
                onClick={() => removeFromCart(product.id)}
                className="text-2xl text-blue-500 hover:text-red-500 transition duration-300"
              >
                <FaShoppingCart />
              </button>
            </div>

            {/* Product Image */}
            <div className="px-4">
              <img
                onClick={() =>
                  handlePdtDetails(
                    product.title,
                    product.id,
                    product.url,
                    product.category,
                    product.description
                  )
                }
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-contain cursor-pointer hover:scale-105 transition duration-300"
              />
            </div>

            {/* Product Details */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 min-h-[56px]">
                {product.title}
              </h3>

              <p className="text-2xl font-bold text-green-600 mt-2">
                ${product.price}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                {product.category}
              </p>

              {/* Buy Button */}
              <div
                onClick={() =>
                  handleBuyPdt(
                    product.title,
                    product.id,
                    product.url,
                    product.category,
                    product.description
                  )
                }
                className="mt-4 flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl cursor-pointer hover:bg-blue-700 transition-all duration-300"
              >
                <FaShoppingBag />
                <span className="font-medium">Buy Now</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShopCard;  