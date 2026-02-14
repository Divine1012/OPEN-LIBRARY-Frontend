import { useState } from "react";
import BookCard from "../components/BookCard";

export default function AdvancedSearch() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    year: "",
    subject: "",
  });

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const params = new URLSearchParams();

    if (form.title) params.append("title", form.title);
    if (form.author) params.append("author", form.author);
    if (form.year) params.append("first_publish_year", form.year);
    if (form.subject) params.append("subject", form.subject);

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?${params.toString()}`
      );

      if (!res.ok) {
        throw new Error("Erreur Open Library");
      }

      const data = await res.json();
      setBooks(data.docs.slice(0, 20));
    } catch {
      setError("Recherche impossible.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Recherche avancée
      </h1>

      <form
        onSubmit={handleSearch}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10"
      >
        <input
          name="title"
          placeholder="Titre"
          onChange={handleChange}
          className="border rounded-xl px-4 py-2"
        />
        <input
          name="author"
          placeholder="Auteur"
          onChange={handleChange}
          className="border rounded-xl px-4 py-2"
        />
        <input
          name="year"
          placeholder="Année (ex: 1998)"
          type="number"
          min="1000"
          max={new Date().getFullYear()}
          className="input"
        />
        <input
          name="subject"
          placeholder="Sujet / Tag"
          onChange={handleChange}
          className="border rounded-xl px-4 py-2"
        />

        <button
          type="submit"
          className="md:col-span-4 bg-black text-white rounded-xl py-2"
        >
          Lancer la recherche
        </button>
      </form>

      {loading && (
        <p className="text-center animate-pulse">
          Recherche en cours…
        </p>
      )}

      {error && (
        <p className="text-center text-red-600">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <BookCard key={book.key} book={book} />
        ))}
      </div>
    </div>
  );
}
