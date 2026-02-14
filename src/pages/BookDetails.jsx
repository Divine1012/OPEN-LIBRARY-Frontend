import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function BookDetails() {
  const { workId } = useParams();

  const [book, setBook] = useState(null);
  const [wiki, setWiki] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        // Open Library
        const res = await fetch(
          `https://openlibrary.org/works/${workId}.json`
        );

        if (!res.ok) {
          throw new Error("Livre introuvable");
        }

        const data = await res.json();
        setBook(data);

        // Wikipédia (non bloquant)
        try {
          const wikiRes = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
              data.title
            )}`
          );

          if (wikiRes.ok) {
            const wikiData = await wikiRes.json();

            if (wikiData.type !== "disambiguation") {
              setWiki(wikiData);
            }
          }
        } catch {
          setWiki(null);
        }
      } catch {
        setError("Impossible de charger les détails du livre.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [workId]);

  if (loading) {
    return (
      <p className="text-center mt-20 animate-pulse text-neutral-500">
        Chargement du livre…
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center mt-20 text-red-600">
        {error}
      </p>
    );
  }

  const coverUrl = book.covers?.[0]
    ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
    : wiki?.thumbnail?.source ||
      "https://via.placeholder.com/300x450?text=No+Cover";

  const description =
    typeof book.description === "string"
      ? book.description
      : book.description?.value;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link to="/" className="text-sm underline text-neutral-600">
        ← Retour
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-8">
        <img
          src={coverUrl}
          alt={book.title}
          className="rounded-2xl shadow-md"
        />

        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold mb-4">
            {book.title}
          </h1>

          <p className="mb-6 text-neutral-700 leading-relaxed">
            {description || "Aucune description disponible."}
          </p>

          {wiki && (
            <>
              <h2 className="text-xl font-semibold mb-2">
                À propos sur Wikipédia
              </h2>

              <p className="text-neutral-700 mb-4">
                {wiki.extract}
              </p>

              <a
                href={wiki.content_urls?.desktop?.page}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-xl bg-black px-6 py-2 text-white hover:opacity-90"
              >
                Lire sur Wikipédia
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
