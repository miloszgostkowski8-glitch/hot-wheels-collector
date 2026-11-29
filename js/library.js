import { saveData, loadData } from "./storage.js";

const LIBRARY_KEY = "library";

export function getLibrary() {
  return loadData(LIBRARY_KEY, []);
}

export function addCar(car) {
  const library = getLibrary();

  const newCar = {
    id: crypto.randomUUID(),
    name: car.name || "Nieznany model",
    year: car.year || null,
    series: car.series || "Nieznana seria",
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
  const library = getLibrary().filter(car => car.id !== id);
  saveData(LIBRARY_KEY, library);
}

export function updateCar(id, changes) {
  const library = getLibrary();

  const updated = library.map(car =>
    car.id === id ? { ...car, ...changes } : car
  );

  saveData(LIBRARY_KEY, updated);
  return updated.find(car => car.id === id);
}

export function findCar(id) {
  return getLibrary().find(car => car.id === id) || null;
}

export function getCarCount() {
  return getLibrary().length;
}
