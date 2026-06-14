import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../service/api";
import { FaShoppingBag } from "react-icons/fa";

function ProductDetails() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
    };

    fetchProducts();
  }, []);

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-2xl font-semibold text-gray-700">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div
        key={product.id}
        className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row">
          {/* Product Image */}
          <div className="lg:w-1/2 bg-gray-50 flex items-center justify-center p-8">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full max-w-md rounded-xl hover:scale-105 transition duration-300"
            />
          </div>

          {/* Product Info */}
          <div className="lg:w-1/2 p-8 flex flex-col justify-center">
            <span className="inline-block bg-blue-100 text-blue-600 text-sm font-medium px-3 py-1 rounded-full mb-4 w-fit">
              {product.category}
            </span>

            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              {product.title}
            </h1>

            <p className="text-5xl font-bold text-green-600 mb-6">
              ${product.price}
            </p>

            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              {product.description}
            </p>

            <button className="flex items-center justify-center gap-3 bg-blue-600 text-white font-semibold text-xl px-8 py-4 rounded-xl hover:bg-blue-700 hover:scale-105 transition duration-300 shadow-md w-full sm:w-60">
              <FaShoppingBag />
              Buy Now
            </button>
          </div>
        </div>

        {/* Description Section */}
        <div className="border-t border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Product Description
          </h2>

          <p className="text-gray-700 leading-8 text-lg">
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
