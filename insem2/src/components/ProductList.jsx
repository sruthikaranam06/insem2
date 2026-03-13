import React from "react";

function ProductList({ products, loading }) {

  if (loading) {
    return <h2 className="loading">Loading Products...</h2>;
  }

  return (
    <div className="product-grid">

      {products.slice(0,12).map((product) => (
        <div className="card" key={product.id}>

          <img src={product.images[0]} alt={product.title} />

          <h3>{product.title}</h3>

          <p className="price">${product.price}</p>

        </div>
      ))}

    </div>
  );
}

export default ProductList;