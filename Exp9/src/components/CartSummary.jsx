import React from "react";

function CartSummary({ cartItems }) {
  return (
    <div>
      <h2>Cart Summary</h2>
      <p>Total Items: {cartItems.length}</p>
    </div>
  );
}

export default CartSummary;