export async function searchBooks(query) {
  if (!query || query.trim() === "") {
    throw new Error("Recherche vide");
  }

  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Erreur API Open Library");
  }

  const data = await response.json();
  return data.docs;
}

export async function getRecentChanges() {
  const response = await fetch(
    "https://openlibrary.org/recentchanges.json?limit=10"
  );

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des modifications récentes");
  }

  return await response.json();
}

export async function getBookDetails(workId) {
  if (!workId) {
    throw new Error("ID du livre manquant");
  }

  const response = await fetch(
    `https://openlibrary.org/works/${workId}.json`
  );

  if (!response.ok) {
    throw new Error("Livre introuvable");
  }

  return await response.json();
}
