import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/?q=${encodeURIComponent(query)}`);
    setQuery("");
  };

  return (
    <header className="bg-indigo-600 text-white px-6 py-4 shadow">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <Link to="/" className="text-2xl font-bold">
          Open Library
        </Link>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un livre..."
            className="rounded-xl px-4 py-2 text-black w-64"
          />
          <button className="bg-black px-4 py-2 rounded-xl hover:opacity-90">
            Rechercher
          </button>
        </form>
      </div>
    </header>
  );
}
