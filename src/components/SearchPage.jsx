
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { searchProducts } from "../service/api";
import Card from "./Card";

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
      <Card products={products} />
    </div>
  );
}

export default SearchPage;
