import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchProducts } from "../service/api";
import Card from "./Card";
import Navbar from "./Navbar";

function SearchPage() {
  const location = useLocation();
  const [products, setProducts] = useState([]);

  const query = new URLSearchParams(location.search).get("q") || "";

  useEffect(() => {
    if (!query) return;

    const fetchProducts = async () => {
      const results = await searchProducts(query);
      setProducts(results);
    };
    fetchProducts();
  }, [query]);

  return (
    <div>
      <Navbar />
      <div className="mt-24">
        <Card products={products} />
      </div>
    </div>
  );
}

export default SearchPage;
