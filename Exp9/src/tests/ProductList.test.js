import '@testing-library/jest-dom';
import { render, screen, fireEvent } from "@testing-library/react";
import ProductList from "./components/ProductList";

const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Phone", price: 500 }
];

test("renders multiple product cards", () => {
  render(<ProductList products={products} addToCart={() => {}} />);

  expect(screen.getByText(/Laptop/i)).toBeInTheDocument();
  expect(screen.getByText(/Phone/i)).toBeInTheDocument();
});

test("adds correct product when button clicked", () => {
  const mockAddToCart = jest.fn();

  render(<ProductList products={products} addToCart={mockAddToCart} />);

  fireEvent.click(screen.getAllByText("Add to Cart")[0]);

  expect(mockAddToCart).toHaveBeenCalledWith(products[0]);
});