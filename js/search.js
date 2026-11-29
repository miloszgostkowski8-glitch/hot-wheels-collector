export function searchLocalModels(models, query) {
  const text = String(query || "").trim().toLowerCase();

  if (!text) return [];

  return models.filter(model => {
    const name = String(model.name || model.model || "").toLowerCase();
    const series = String(model.series || model.collection || "").toLowerCase();
    const year = String(model.year || "");

    return (
      name.includes(text) ||
      series.includes(text) ||
      year.includes(text)
    );
  });
}

export function createWebSearchUrl(query) {
  const text = encodeURIComponent(
    `Hot Wheels ${String(query || "").trim()} model year series`
  );

  return `https://www.google.com/search?q=${text}`;
}

export function createImageSearchUrl(query) {
  const text = encodeURIComponent(
    `Hot Wheels ${String(query || "").trim()}`
  );

  return `https://www.google.com/search?tbm=isch&q=${text}`;
}

export function sortSearchResults(models) {
  return [...models].sort((a, b) =>
    String(a.name || a.model || "").localeCompare(
      String(b.name || b.model || ""),
      "pl"
    )
  );
}
