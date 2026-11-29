import { loadData, saveData } from "./storage.js";
import { getLibrary } from "./library.js";

const PROFILE_KEY = "profile";

export function getProfile() {
  return loadData(PROFILE_KEY, {
    username: "Kolekcjoner",
    avatar: "",
    description: "",
    createdAt: new Date().toISOString()
  });
}

export function updateProfile(changes) {
  const profile = {
    ...getProfile(),
    ...changes,
    updatedAt: new Date().toISOString()
  };

  saveData(PROFILE_KEY, profile);
  return profile;
}

export function getProfileSummary() {
  const profile = getProfile();
  const cars = getLibrary();

  return {
    ...profile,
    totalCars: cars.length,
    favoriteCars: cars.filter(car => car.favorite).length,
    collectionValue: cars.reduce(
      (sum, car) => sum + (Number(car.purchasePrice) || 0),
      0
    )
  };
}

export function resetProfile() {
  saveData(PROFILE_KEY, {
    username: "Kolekcjoner",
    avatar: "",
    description: "",
    createdAt: new Date().toISOString()
  });
}
