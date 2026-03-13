import '@testing-library/jest-dom';
import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "./components/ProductCard";

const product = {
  id: 1,
  name: "Laptop",
  price: 1000
};

test("renders product name and price", () => {
  render(<ProductCard product={product} addToCart={() => {}} />);

  expect(screen.getByText("Laptop")).toBeInTheDocument();
  expect(screen.getByText("Price: $1000")).toBeInTheDocument();
});

test("calls addToCart when button is clicked", () => {
  const mockAddToCart = jest.fn();

  render(<ProductCard product={product} addToCart={mockAddToCart} />);

  fireEvent.click(screen.getByText("Add to Cart"));

  expect(mockAddToCart).toHaveBeenCalledTimes(1);
});