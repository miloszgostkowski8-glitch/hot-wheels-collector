
import { saveData, loadData } from "./storage.js";

const LIBRARY_KEY = "library";
const TRASH_KEY = "deleted-cars";

function createId() {
  return globalThis.crypto?.randomUUID?.() ||
    `car-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function getLibrary() {
  return loadData(LIBRARY_KEY, []);
}

export function addCar(car = {}) {
  const library = getLibrary();

  const newCar = {
    id: createId(),
    name: car.name?.trim() || "Nieznany model",
    year: car.year || null,
    series: car.series?.trim() || "Nieznana seria",
    image: car.image || "",
    purchasePrice: Number(car.purchasePrice) || 0,
    purchaseDate: car.purchaseDate || "",
    condition: car.condition || "Nie określono",
    notes: car.notes || "",
    favorite: false,
    dateAdded: new Date().toISOString()
  };

  library.push(newCar);
  saveData(LIBRARY_KEY, library);

  return newCar;
}

export function removeCar(id) {
  const library = getLibrary();
  const car = library.find(item => item.id === id);

  if (!car) return false;

  const trash = loadData(TRASH_KEY, []);

  trash.unshift({
    ...car,
    deletedAt: new Date().toISOString()
  });

  saveData(TRASH_KEY, trash.slice(0, 30));
  saveData(
    LIBRARY_KEY,
    library.filter(item => item.id !== id)
  );

  return true;
}

export function restoreCar(id) {
  const trash = loadData(TRASH_KEY, []);
  const car = trash.find(item => item.id === id);

  if (!car) return false;

  const library = getLibrary();

  const { deletedAt, ...restoredCar } = car;

  if (library.some(item => item.id === id)) return false;

  library.push(restoredCar);

  saveData(LIBRARY_KEY, library);
  saveData(
    TRASH_KEY,
    trash.filter(item => item.id !== id)
  );

  return true;
}

export function getDeletedCars() {
  return loadData(TRASH_KEY, []);
}

export function permanentlyDeleteCar(id) {
  const trash = getDeletedCars();
  saveData(
    TRASH_KEY,
    trash.filter(item => item.id !== id)
  );
}

export function updateCar(id, changes) {
  const library = getLibrary();

  const updated = library.map(car => {
    if (car.id !== id) return car;

    return {
      ...car,
      ...changes,
      id: car.id
    };
  });

  saveData(LIBRARY_KEY, updated);

  return updated.find(car => car.id === id) || null;
}

export function findCar(id) {
  return getLibrary().find(car => car.id === id) || null;
}

export function getCarCount() {
  return getLibrary().length;
    }
