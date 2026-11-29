import { getLibrary } from "./library.js";

export function findDuplicates() {
  const cars = getLibrary();
  const groups = {};

  cars.forEach(car => {
    const key = `${car.name.toLowerCase()}-${car.year || ""}`;

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(car);
  });

  return Object.values(groups).filter(group => group.length > 1);
}

export function getDuplicateCount() {
  return findDuplicates().reduce(
    (total, group) => total + group.length - 1,
    0
  );
}

export function hasDuplicate(name, year) {
  return getLibrary().some(car =>
    car.name.toLowerCase() === String(name).toLowerCase() &&
    String(car.year || "") === String(year || "")
  );
}
