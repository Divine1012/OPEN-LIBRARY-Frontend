export async function getWikipediaSummary(title) {
  if (!title) {
    return null;
  }

  const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
    title
  )}`;

  const response = await fetch(url);

  if (!response.ok) {
    return null;
  }

  return await response.json();
}
