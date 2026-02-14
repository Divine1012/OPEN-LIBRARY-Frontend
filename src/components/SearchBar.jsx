import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [value, setValue] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!value.trim()) return;

    navigate(`/?q=${encodeURIComponent(value.trim())}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center gap-2 mb-10"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Rechercher un livre, un auteur..."
        className="border border-slate-300 focus:outline-none focus:ring-2 focus:ring-violet-500 rounded-xl px-4 py-2"
      />

      <button
        type="submit"
        className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-2 rounded-xl transition"
      >
        Rechercher
      </button>
    </form>
  );
}
