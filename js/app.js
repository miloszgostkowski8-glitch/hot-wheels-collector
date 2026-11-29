
const STORAGE_KEY = "hw-collector-library";
const FAVORITES_KEY = "hw-collector-favorites";

let models = [];
let collections = [];
let library = [];
let favorites = [];

const pageContent = document.getElementById("pageContent");

const modules = {
  library: {
    title: "Moja kolekcja",
    description: "Tutaj znajdziesz wszystkie dodane samochody."
  },
  collections: {
    title: "Katalog kolekcji",
    description: "Tutaj będzie alfabetyczny katalog kolekcji Hot Wheels."
  },
  garage: {
    title: "Wirtualny garaż",
    description: "Tutaj zobaczysz swoje samochody w wirtualnym garażu."
  },
  wishlist: {
    title: "Lista życzeń",
    description: "Tutaj zapiszesz modele, które chcesz zdobyć."
  },
  favorites: {
    title: "Ulubione",
    description: "Tutaj znajdziesz swoje ulubione modele."
  },
  scanner: {
    title: "Skaner modeli",
    description: "Tutaj przygotujemy rozpoznawanie samochodów ze zdjęć."
  },
  valuation: {
    title: "Wycena",
    description: "Tutaj będziemy szacować wartość modeli."
  },
  statistics: {
    title: "Statystyki",
    description: "Tutaj znajdziesz szczegółowe statystyki kolekcji."
  },
  releases: {
    title: "Nowości i premiery",
    description: "Tutaj znajdziesz informacje o nowych modelach."
  },
  settings: {
    title: "Ustawienia",
    description: "Tutaj dostosujesz działanie aplikacji."
  }
};

// Bezpieczne odczytywanie danych
function readStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// Wczytywanie danych z plików JSON
async function loadDatabase() {
  try {
    const [modelsResponse, collectionsResponse] = await Promise.all([
      fetch("./data/models.json"),
      fetch("./data/collections.json")
    ]);

    if (modelsResponse.ok) {
      const data = await modelsResponse.json();
      models = Array.isArray(data) ? data : data.models || [];
    }

    if (collectionsResponse.ok) {
      const data = await collectionsResponse.json();
      collections = Array.isArray(data)
        ? data
        : data.collections || [];
    }
  } catch (error) {
    console.error("Nie udało się wczytać bazy danych:", error);
  }
}

// Aktualizacja statystyk
function updateStats() {
  document.getElementById("totalCars").textContent = library.length;
  document.getElementById("totalFavorites").textContent = favorites.length;

  const totalValue = library.reduce((sum, car) => {
    return sum + (Number(car.purchasePrice) || 0);
  }, 0);

  document.getElementById("collectionValue").textContent =
    totalValue.toLocaleString("pl-PL") + " zł";

  document.getElementById("totalCollections").textContent =
    collections.length;
}

// Otwieranie modułów
function openModule(page) {
  const module = modules[page];

  if (!module) return;

  pageContent.replaceChildren();

  const heading = document.createElement("h2");
  heading.textContent = module.title;

  const description = document.createElement("p");
  description.textContent = module.description;

  pageContent.append(heading, description);
  pageContent.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// Wyszukiwanie modeli w lokalnej bazie
function searchModels() {
  const input = document.getElementById("mainSearch");
  const query = input.value.trim().toLowerCase();

  if (!query) {
    input.focus();
    return;
  }

  const results = models.filter(model => {
    const name = String(model.name || model.model || "").toLowerCase();
    const series = String(model.series || model.collection || "").toLowerCase();

    return name.includes(query) || series.includes(query);
  });

  pageContent.replaceChildren();

  const heading = document.createElement("h2");
  heading.textContent = "Wyniki wyszukiwania";

  const info = document.createElement("p");
  info.textContent = `Znaleziono: ${results.length}`;

  pageContent.append(heading, info);

  if (results.length === 0) {
    const empty = document.createElement("p");
    empty.textContent =
      "Nie znaleziono modelu w lokalnej bazie. Automatyczne wyszukiwanie internetowe dodamy w kolejnym etapie.";
    pageContent.append(empty);
    return;
  }

  results.forEach(model => {
    const card = document.createElement("article");
    card.className = "stat-card";

    const name = document.createElement("h3");
    name.textContent = model.name || model.model || "Nieznany model";

    const details = document.createElement("p");
    details.textContent = [
      model.year || "Rok nieznany",
      model.series || model.collection || "Seria nieznana"
    ].join(" • ");

    card.append(name, details);
    pageContent.append(card);
  });
}

// Obsługa menu
document.querySelectorAll(".module-card").forEach(button => {
  button.addEventListener("click", () => {
    openModule(button.dataset.page);
  });
});

// Obsługa wyszukiwarki
document.getElementById("searchButton")
  .addEventListener("click", searchModels);

document.getElementById("mainSearch")
  .addEventListener("keydown", event => {
    if (event.key === "Enter") {
      searchModels();
    }
  });

// Przycisk profilu
document.getElementById("profileButton")
  .addEventListener("click", () => {
    openModule("settings");
  });

// Uruchomienie aplikacji
async function startApp() {
  library = readStorage(STORAGE_KEY);
  favorites = readStorage(FAVORITES_KEY);

  await loadDatabase();

  updateStats();

  console.log("HOT WHEELS COLLECTOR uruchomiony.");
  console.log("Modele w bazie:", models.length);
  console.log("Kolekcje w bazie:", collections.length);
}

startApp();

// Rejestracja Service Workera
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(error => {
        console.error("Błąd Service Workera:", error);
      });
  });
    }
    
