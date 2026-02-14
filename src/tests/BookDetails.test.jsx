import { render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { vi } from "vitest";
import BookDetails from "../pages/BookDetails";

// mock useParams
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useParams: () => ({ workId: "TEST_ID" }),
  };
});

beforeEach(() => {
  global.fetch = vi.fn((url) => {
    // Open Library
    if (url.includes("openlibrary.org")) {
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            title: "Livre de test",
            description: "Description test",
            covers: [],
          }),
      });
    }

    // Wikipédia
    if (url.includes("wikipedia.org")) {
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            extract: "Résumé Wikipédia",
            content_urls: {
              desktop: {
                page: "https://fr.wikipedia.org/wiki/Test",
              },
            },
          }),
      });
    }
  });
});

test("affiche le titre du livre", async () => {
  render(
    <BrowserRouter>
      <BookDetails />
    </BrowserRouter>
  );

  await waitFor(() => {
    expect(screen.getByText("Livre de test")).toBeInTheDocument();
  });
});
