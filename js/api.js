const SOURCES = {
  google: "https://www.google.com/search?q=",
  images: "https://www.google.com/search?tbm=isch&q=",
  wiki: "https://en.wikipedia.org/w/api.php"
};

export function getWebSearchUrl(query) {
  return SOURCES.google + encodeURIComponent(
    `Hot Wheels ${query}`
  );
}

export function getImageSearchUrl(query) {
  return SOURCES.images + encodeURIComponent(
    `Hot Wheels ${query}`
  );
}

export async function searchWikipedia(query) {
  const url = new URL(SOURCES.wiki);

  url.search = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `Hot Wheels ${query}`,
    gsrlimit: "10",
    prop: "extracts",
    exintro: "1",
    explaintext: "1",
    format: "json",
    origin: "*"
  });

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Błąd połączenia z Wikipedią");
    }

    const data = await response.json();

    return Object.values(data.query?.pages || {});
  } catch (error) {
    console.error("Wyszukiwanie nie powiodło się:", error);
    return [];
  }
}
