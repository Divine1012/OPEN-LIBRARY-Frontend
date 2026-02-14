import { Link } from "react-router-dom";

export default function BookCard({ book }) {
    if (!book?.key) return null;
    
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : "https://via.placeholder.com/300x450?text=No+Cover";

  const workId = book.key.replace("/works/", "");

  return (
    <Link to={`/book/${workId}`}>
      <div className="rounded-2xl bg-white shadow hover:shadow-lg transition overflow-hidden">
        <img
          src={coverUrl}
          alt={`Couverture de ${book.title}`}
          className="h-64 w-full object-cover"
        />

        <div className="p-4">
          <h3 className="font-semibold text-lg line-clamp-2">
            {book.title}
          </h3>

          <p className="text-sm text-neutral-600">
            {book.author_name?.[0] || "Auteur inconnu"}
          </p>
        </div>
      </div>
    </Link>
  );
}
