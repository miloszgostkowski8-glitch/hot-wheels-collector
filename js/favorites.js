import { saveData, loadData } from "./storage.js";

const FAVORITES_KEY = "favorites";

export function getFavorites() {
  return loadData(FAVORITES_KEY, []);
}

export function isFavorite(carId) {
  return getFavorites().includes(carId);
}

export function addFavorite(carId) {
  const favorites = getFavorites();

  if (!favorites.includes(carId)) {
    favorites.push(carId);
    saveData(FAVORITES_KEY, favorites);
  }

  return favorites;
}

export function removeFavorite(carId) {
  const favorites = getFavorites().filter(id => id !== carId);
  saveData(FAVORITES_KEY, favorites);
  return favorites;
}

export function toggleFavorite(carId) {
  if (isFavorite(carId)) {
    return removeFavorite(carId);
  }

  return addFavorite(carId);
}

export function clearFavorites() {
  saveData(FAVORITES_KEY, []);
}
