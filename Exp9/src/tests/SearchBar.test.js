import '@testing-library/jest-dom';
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

function SearchBar({ onSearch }) {
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      onSearch(e.target.elements.search.value);
    }}>
      <input name="search" placeholder="Search product" />
      <button type="submit">Search</button>
    </form>
  );
}

test("typing and submitting search form", async () => {
  const mockSearch = jest.fn();

  render(<SearchBar onSearch={mockSearch} />);

  const input = screen.getByPlaceholderText("Search product");


  const button = screen.getByText("Search");

  await userEvent.type(input, "Laptop");
  await userEvent.click(button);

  expect(mockSearch).toHaveBeenCalledWith("Laptop");
});