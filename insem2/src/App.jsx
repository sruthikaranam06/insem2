import React from "react";
import "./App.css";
import ProductContainer from "./components/ProductContainer";

function App() {
  return (
    <div className="app">
      <h1 className="title">Product Listing</h1>

      <ProductContainer />

    </div>
  );
}

export default App;