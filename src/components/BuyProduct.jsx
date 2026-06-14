import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../service/api";
import { FaShoppingBag } from "react-icons/fa";

function BuyProduct() {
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
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <div
        key={product.id}
        className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="md:w-1/2 flex items-center justify-center p-8 bg-gray-50">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full max-w-sm rounded-xl hover:scale-105 transition duration-300"
            />
          </div>

          {/* Details Section */}
          <div className="md:w-1/2 p-8 flex flex-col justify-center">
            <span className="inline-block bg-blue-100 text-blue-600 text-sm font-medium px-3 py-1 rounded-full mb-4 w-fit">
              {product.category}
            </span>

            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {product.title}
            </h1>

            <p className="text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>

            <div className="mb-8">
              <p className="text-gray-500 text-sm">Price</p>
              <h2 className="text-4xl font-bold text-green-600">
                ${product.price}
              </h2>
            </div>

            <button className="flex items-center justify-center gap-3 w-full md:w-52 bg-blue-600 text-white text-lg font-semibold py-3 rounded-xl hover:bg-blue-700 hover:scale-105 transition duration-300 shadow-md">
              <FaShoppingBag />
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuyProduct;
