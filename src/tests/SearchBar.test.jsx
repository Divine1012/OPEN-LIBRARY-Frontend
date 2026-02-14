import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import SearchBar from "../components/SearchBar";

test("affiche la barre de recherche", () => {
  render(
    <BrowserRouter>
      <SearchBar />
    </BrowserRouter>
  );

  const input = screen.getByPlaceholderText("Rechercher un livre, un auteur...");

  expect(input).toBeInTheDocument();
});
