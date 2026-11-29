import { getLibrary } from "./library.js";
import { getFavorites } from "./favorites.js";
import { getWishlist } from "./wishlist.js";

export function getStatistics() {
  const cars = getLibrary();

  const totalPurchaseValue = cars.reduce(
    (sum, car) => sum + (Number(car.purchasePrice) || 0),
    0
  );

  const years = cars
    .map(car => Number(car.year))
    .filter(year => Number.isFinite(year) && year > 0);

  const series = new Set(
    cars.map(car => car.series).filter(Boolean)
  );

  return {
    totalCars: cars.length,
    favorites: getFavorites().length,
    wishlist: getWishlist().length,
    totalPurchaseValue,
    averagePurchasePrice: cars.length
      ? totalPurchaseValue / cars.length
      : 0,
    oldestYear: years.length ? Math.min(...years) : null,
    newestYear: years.length ? Math.max(...years) : null,
    differentSeries: series.size
  };
}

export function getSeriesStatistics() {
  const result = {};

  getLibrary().forEach(car => {
    const name = car.series || "Nieznana seria";
    result[name] = (result[name] || 0) + 1;
  });

  return Object.entries(result)
    .map(([series, count]) => ({ series, count }))
    .sort((a, b) => b.count - a.count);
    }
