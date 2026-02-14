import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";
import { Link, useSearchParams } from "react-router-dom";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");

  // Recherche rapide
  useEffect(() => {
    if (!query) return;

    const searchBooks = async () => {
      setLoading(true);
      setError(null);
      setBooks([]);

      try {
        const res = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`
        );

        if (!res.ok) throw new Error();

        const data = await res.json();
        setBooks(data.docs.slice(0, 20));
      } catch {
        setError("Erreur lors de la recherche.");
      } finally {
        setLoading(false);
      }
    };

    searchBooks();
  }, [query]);

  // RecentChanges
  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const res = await fetch(
          "https://openlibrary.org/recentchanges.json?limit=8"
        );
        const data = await res.json();
        setRecent(data);
      } catch {
        // silencieux volontairement (non bloquant)
      }
    };

    fetchRecent();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Intro */}
      <h1 className="text-4xl font-bold text-center mb-4">
        Bibliothèque municipale
      </h1>

      <p className="text-center text-neutral-600 mb-8">
        Recherchez un livre, un auteur ou explorez les nouveautés
      </p>

      {/* Barre recherche locale (optionnelle mais OK) */}
      <SearchBar />

      {/* États UX */}
      {loading && (
        <p className="text-center mt-10 animate-pulse text-neutral-500">
          Chargement des livres…
        </p>
      )}

      {error && (
        <p className="text-center mt-10 text-red-600">
          {error}
        </p>
      )}

      {!loading && query && books.length === 0 && (
        <p className="text-center mt-10 text-neutral-500">
          Aucun résultat trouvé.
        </p>
      )}

      {/* Résultats recherche */}
      {books.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
          {books.map((book) => (
            <BookCard key={book.key} book={book} />
          ))}
        </div>
      )}

      {/* Recent changes */}
      {!query && recent.length > 0 && (
        <>
          <h2 className="text-2xl font-semibold mt-16 mb-6">
            Modifications récentes
          </h2>

          <ul className="space-y-3">
            {recent.map((item, index) => (
              <li
                key={index}
                className="bg-white rounded-xl p-4 shadow text-sm"
              >
                <span className="font-medium">
                  {item.author?.key || "Utilisateur"}
                </span>{" "}
                a modifié{" "}
                <span className="italic">
                  {item.comment || "un document"}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Recherche avancée */}
      <div className="text-center mt-10">
        <Link
          to="/advanced-search"
          className="text-sm underline text-neutral-600"
        >
          Recherche avancée
        </Link>
      </div>
    </div>
  );
}
