import { saveData, loadData } from "./storage.js";

const WISHLIST_KEY = "wishlist";

export function getWishlist() {
  return loadData(WISHLIST_KEY, []);
}

export function addToWishlist(car) {
  const wishlist = getWishlist();

  const exists = wishlist.some(item =>
    item.name.toLowerCase() === String(car.name).toLowerCase()
  );

  if (exists) return false;

  wishlist.push({
    id: crypto.randomUUID(),
    name: car.name || "Nieznany model",
    year: car.year || null,
    series: car.series || "Nieznana seria",
    image: car.image || "",
    estimatedValue: Number(car.estimatedValue) || 0,
    dateAdded: new Date().toISOString()
  });

  saveData(WISHLIST_KEY, wishlist);
  return true;
}

export function removeFromWishlist(id) {
  const updated = getWishlist().filter(car => car.id !== id);
  saveData(WISHLIST_KEY, updated);
}

export function isOnWishlist(name) {
  return getWishlist().some(car =>
    car.name.toLowerCase() === String(name).toLowerCase()
  );
}

export function clearWishlist() {
  saveData(WISHLIST_KEY, []);
}
