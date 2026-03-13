import React, { useState } from "react";
import ProductList from "./components/ProductList";
import CartSummary from "./components/CartSummary";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
    { id: 3, name: "Headphones", price: 3000 },
  ];

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h1>Shopping App</h1>

      <input
        placeholder="Search product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ProductList
        products={filteredProducts}
        onAddToCart={handleAddToCart}
      />

      <CartSummary cartItems={cart} total={total} />
    </div>
  );
}

export default App;
