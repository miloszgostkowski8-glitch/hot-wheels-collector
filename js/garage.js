import { getLibrary } from "./library.js";

export function getGarageCars() {
  return getLibrary();
}

export function getGarageStats() {
  const cars = getGarageCars();

  return {
    total: cars.length,
    favorites: cars.filter(car => car.favorite).length,
    withPhotos: cars.filter(car => car.image).length,
    totalPurchaseValue: cars.reduce(
      (sum, car) => sum + (Number(car.purchasePrice) || 0),
      0
    )
  };
}

export function groupCarsBySeries() {
  const groups = {};

  getGarageCars().forEach(car => {
    const series = car.series || "Inne";

    if (!groups[series]) {
      groups[series] = [];
    }

    groups[series].push(car);
  });

  return groups;
}

export function sortGarageCars(order = "name") {
  const cars = [...getGarageCars()];

  if (order === "year") {
    return cars.sort((a, b) => (a.year || 0) - (b.year || 0));
  }

  if (order === "value") {
    return cars.sort(
      (a, b) => (b.purchasePrice || 0) - (a.purchasePrice || 0)
    );
  }

  return cars.sort((a, b) =>
    a.name.localeCompare(b.name, "pl")
  );
}
