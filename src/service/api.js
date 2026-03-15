export const getProducts = async () => {
  try {
    const response = await fetch("https://dummyjson.com/products");

    const data = await response.json();

    return data.products || [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const searchProducts = async (query) => {
  try {
    const response = await fetch(
      `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
    );

    const data = await response.json();

    return data.products || [];
  } catch (error) {
    console.error(error);
    return [];
  }
};