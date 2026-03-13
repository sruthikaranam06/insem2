import React, { useState, useEffect } from "react";
const createFetchTracker = () => {
  let fetchCount = 0;
  let lastFetchTime = null;

  return () => {
    fetchCount++;
    lastFetchTime = new Date().toLocaleTimeString();
    console.log("Fetch Count:", fetchCount);
    console.log("Last Fetch Time:", lastFetchTime);
  };
};

const trackFetch = createFetchTracker();
const ProductCard = ({ id, title, price, thumbnail }) => {
  return (
    <div>
      <img src={thumbnail} alt={title} width="150" />
      <h3>{title}</h3>
      <p>Price: ${price}</p>
      <p>ID: {id}</p>
    </div>
  );
};
const SkeletonCard = () => {
  return (
    <div>
      <p>Loading image...</p>
      <p>Loading title...</p>
      <p>Loading price...</p>
    </div>
  );
};
const ProductListingPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        trackFetch();

        const response = await fetch(
          "https://dummyjson.com/products"
        );
        const data = await response.json();

        const formattedData = data.products.map((item) => ({
          id: item.id,
          title: item.title,
          price: item.price,
          thumbnail: item.thumbnail,
        }));

        setProducts(formattedData);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <h1>Product Listing Page</h1>

      {loading
        ? Array(4)
            .fill()
            .map((_, index) => <SkeletonCard key={index} />)
        : products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
    </div>
  );
};

export default ProductListingPage;