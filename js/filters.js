export function filterCars(cars, options = {}) {
  const {
    search = "",
    series = "",
    year = "",
    favoritesOnly = false,
    favorites = []
  } = options;

  const query = search.toLowerCase().trim();

  return cars.filter(car => {
    const matchesSearch =
      !query ||
      String(car.name || "").toLowerCase().includes(query) ||
      String(car.series || "").toLowerCase().includes(query);

    const matchesSeries =
      !series || car.series === series;

    const matchesYear =
      !year || String(car.year) === String(year);

    const matchesFavorite =
      !favoritesOnly || favorites.includes(car.id);

    return (
      matchesSearch &&
      matchesSeries &&
      matchesYear &&
      matchesFavorite
    );
  });
}

export function sortCars(cars, order = "name") {
  return [...cars].sort((a, b) => {
    if (order === "year") {
      return (Number(a.year) || 0) - (Number(b.year) || 0);
    }

    if (order === "year-newest") {
      return (Number(b.year) || 0) - (Number(a.year) || 0);
    }

    if (order === "price") {
      return (Number(a.purchasePrice) || 0) -
        (Number(b.purchasePrice) || 0);
    }

    if (order === "price-highest") {
      return (Number(b.purchasePrice) || 0) -
        (Number(a.purchasePrice) || 0);
    }

    return String(a.name || "").localeCompare(
      String(b.name || ""),
      "pl"
    );
  });
}

export function getAvailableSeries(cars) {
  return [...new Set(
    cars.map(car => car.series).filter(Boolean)
  )].sort((a, b) => a.localeCompare(b, "pl"));
}

export function getAvailableYears(cars) {
  return [...new Set(
    cars.map(car => car.year).filter(Boolean)
  )].sort((a, b) => Number(a) - Number(b));
          }
