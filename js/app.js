
import { loadData } from "./storage.js";
import {
  getLibrary,
  addCar,
  removeCar,
  updateCar,
  restoreCar,
  getDeletedCars,
  permanentlyDeleteCar
} from "./library.js";
import { getFavorites, toggleFavorite } from "./favorites.js";
import { getWishlist, addToWishlist, removeFromWishlist } from "./wishlist.js";
import { getStatistics } from "./statistics.js";
import { getAchievements } from "./achievements.js";
import { getSettings, formatCurrency } from "./settings.js";
import { getUpcomingReleases } from "./releases.js";
import { filterCars, sortCars } from "./filters.js";
import { findDuplicates } from "./duplicates.js";
import { navigateTo } from "./navigation.js";
import { getWebSearchUrl } from "./api.js";

const pageContent = document.getElementById("pageContent");

let currentFilter = "all";

function createElement(tag, text, className = "") {
  const element = document.createElement(tag);
  element.textContent = text;

  if (className) element.className = className;

  return element;
}

function renderHome() {
  const stats = getStatistics();

  document.getElementById("totalCars").textContent = stats.totalCars;
  document.getElementById("totalFavorites").textContent = stats.favorites;
  document.getElementById("collectionValue").textContent =
    formatCurrency(stats.totalPurchaseValue);

  pageContent.replaceChildren(
    createElement("h2", "HOT WHEELS COLLECTOR"),
    createElement("p", "Wybierz moduł i zarządzaj swoją kolekcją.")
  );
}


function renderLibrary() {
  const cars = getLibrary();

  pageContent.replaceChildren(
    createElement("h2", "Moja kolekcja")
  );

  const addButton = createElement("button", "＋ Dodaj samochód");
  addButton.addEventListener("click", showAddCarForm);
  pageContent.append(addButton);

  if (!cars.length) {
    pageContent.append(
      createElement("p", "Twoja kolekcja jest jeszcze pusta.")
    );
  }

  cars.forEach(car => {
    const card = createElement("article", "", "stat-card");

    card.append(
      createElement("h3", car.name),
      createElement("p", `Rok produkcji: ${car.year || "Nieznany"}`),
      createElement("p", `Seria: ${car.series}`),
      createElement("p", `Cena zakupu: ${formatCurrency(car.purchasePrice)}`)
    );

    if (car.image) {
      const image = document.createElement("img");
      image.src = car.image;
      image.alt = car.name;
      image.style.maxWidth = "180px";
      image.style.borderRadius = "14px";
      card.append(image);
    }

    const favoriteButton = createElement(
      "button",
      getFavorites().includes(car.id)
        ? "★ Usuń z ulubionych"
        : "☆ Dodaj do ulubionych"
    );

    favoriteButton.addEventListener("click", () => {
      toggleFavorite(car.id);
      renderLibrary();
      updateStats();
    });

    const editButton = createElement("button", "✎ Edytuj");

    editButton.addEventListener("click", () => {
      showEditCarForm(car);
    });

    const deleteButton = createElement("button", "Usuń samochód");

    deleteButton.addEventListener("click", () => {
      showDeleteConfirmation(car);
    });

    card.append(favoriteButton, editButton, deleteButton);
    pageContent.append(card);
  });

  const trash = getDeletedCars();

  if (trash.length) {
    const restoreButton = createElement(
      "button",
      "↶ Przywróć ostatnio usunięty samochód"
    );

    restoreButton.addEventListener("click", () => {
      restoreCar(trash[0].id);
      renderLibrary();
      updateStats();
    });

    pageContent.append(restoreButton);
  }
}

function showDeleteConfirmation(car) {
  pageContent.replaceChildren(
    createElement("h2", "Potwierdzenie usunięcia"),
    createElement("p", `Czy na pewno chcesz usunąć model ${car.name}?`),
    createElement("p", "Samochód będzie można później przywrócić.")
  );

  const confirmButton = createElement("button", "Tak, usuń samochód");
  const cancelButton = createElement("button", "Anuluj");

  confirmButton.addEventListener("click", () => {
    removeCar(car.id);
    renderLibrary();
    function renderTrash() {
  const trash = getDeletedCars();

  pageContent.innerHTML = `
    <h2>Kosz</h2>
    <p>Usunięte modele: ${trash.length}</p>
    <div id="trashList"></div>
    <button id="emptyTrashButton">Opróżnij cały kosz</button>
  `;

  const list = document.getElementById("trashList");

  if (trash.length === 0) {
    list.innerHTML = "<p>Kosz jest pusty.</p>";
  }

  trash.forEach(car => {
    const item = document.createElement("div");
    item.className = "stat-card";

    const name = document.createElement("strong");
    name.textContent = car.name;

    const details = document.createElement("p");
    details.textContent = `${car.year || "Brak roku"} | ${car.series}`;

    const restoreButton = document.createElement("button");
    restoreButton.textContent = "Przywróć";
    restoreButton.onclick = () => {
      restoreCar(car.id);
      renderTrash();
      updateStats();
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Usuń na zawsze";
    deleteButton.onclick = () => {
      if (confirm("Czy na pewno trwale usunąć ten model?")) {
        permanentlyDeleteCar(car.id);
        renderTrash();
        updateStats();
      }
    };

    item.append(name, details, restoreButton, deleteButton);
    list.appendChild(item);
  });

  document.getElementById("emptyTrashButton").onclick = () => {
    if (trash.length && confirm("Czy na pewno opróżnić cały kosz?")) {
      trash.forEach(car => permanentlyDeleteCar(car.id));
      renderTrash();
      updateStats();
    }
  };
                    }
    updateStats();
  });

  cancelButton.addEventListener("click", renderLibrary);

  pageContent.append(confirmButton, cancelButton);
}

function showEditCarForm(car) {
  pageContent.replaceChildren(
    createElement("h2", "Edytuj samochód")
  );

  const form = document.createElement("form");
  const fields = [
    ["name", "Nazwa modelu"],
    ["year", "Rok produkcji"],
    ["series", "Seria"],
    ["purchasePrice", "Cena zakupu"],
    ["image", "Adres zdjęcia"],
    ["notes", "Notatki"]
  ];

  const inputs = {};

  fields.forEach(([key, label]) => {
    const input = document.createElement("input");
    input.placeholder = label;
    input.name = key;
    input.value = car[key] ?? "";

    if (key === "year" || key === "purchasePrice") {
      input.type = "number";
    }

    if (key === "name") input.required = true;

    inputs[key] = input;
    form.append(input);
  });

  const saveButton = createElement("button", "Zapisz zmiany");
  saveButton.type = "submit";

  const cancelButton = createElement("button", "Anuluj");
  cancelButton.type = "button";
  cancelButton.addEventListener("click", renderLibrary);

  form.append(saveButton, cancelButton);

  form.addEventListener("submit", event => {
    event.preventDefault();

    updateCar(car.id, {
      name: inputs.name.value.trim(),
      year: inputs.year.value || null,
      series: inputs.series.value.trim() || "Nieznana seria",
      purchasePrice: Number(inputs.purchasePrice.value) || 0,
      image: inputs.image.value.trim(),
      notes: inputs.notes.value
    });

    renderLibrary();
    updateStats();
  });

  pageContent.append(form);
}


function showAddCarForm() {
  pageContent.replaceChildren(
    createElement("h2", "Dodaj samochód")
  );

  const form = document.createElement("form");

  const fields = [
    ["name", "Nazwa modelu"],
    ["year", "Rok produkcji"],
    ["series", "Seria"],
    ["purchasePrice", "Cena zakupu"]
  ];

  const inputs = {};

  fields.forEach(([key, label]) => {
    const input = document.createElement("input");
    input.placeholder = label;
    input.name = key;
    input.required = key === "name";

    if (key === "year" || key === "purchasePrice") {
      input.type = "number";
    }

    inputs[key] = input;
    form.append(input);
  });

  const saveButton = createElement("button", "Zapisz samochód");
  saveButton.type = "submit";
  form.append(saveButton);

  form.addEventListener("submit", event => {
    event.preventDefault();

    addCar({
      name: inputs.name.value,
      year: inputs.year.value,
      series: inputs.series.value,
      purchasePrice: inputs.purchasePrice.value
    });

    updateStats();
    renderLibrary();
  });

  pageContent.append(form);
}

function renderWishlist() {
  pageContent.replaceChildren(
    createElement("h2", "Lista życzeń")
  );

  getWishlist().forEach(car => {
    const card = createElement("article", "", "stat-card");
    card.append(createElement("h3", car.name));

    const removeButton = createElement("button", "Usuń");
    removeButton.addEventListener("click", () => {
      removeFromWishlist(car.id);
      renderWishlist();
    });

    card.append(removeButton);
    pageContent.append(card);
  });

  if (!getWishlist().length) {
    pageContent.append(createElement("p", "Lista życzeń jest pusta."));
  }
}

function renderFavorites() {
  const favorites = getFavorites();
  const cars = getLibrary().filter(car => favorites.includes(car.id));

  pageContent.replaceChildren(
    createElement("h2", "Ulubione")
  );

  cars.forEach(car => {
    pageContent.append(createElement("p", car.name));
  });

  if (!cars.length) {
    pageContent.append(createElement("p", "Nie masz jeszcze ulubionych."));
  }
}

function renderStatistics() {
  const stats = getStatistics();

  pageContent.replaceChildren(
    createElement("h2", "Statystyki"),
    createElement("p", `Samochody: ${stats.totalCars}`),
    createElement("p", `Ulubione: ${stats.favorites}`),
    createElement("p", `Lista życzeń: ${stats.wishlist}`),
    createElement("p", `Wartość zakupów: ${formatCurrency(stats.totalPurchaseValue)}`),
    createElement("p", `Różne serie: ${stats.differentSeries}`)
  );
}

function renderAchievements() {
  pageContent.replaceChildren(
    createElement("h2", "Osiągnięcia")
  );

  getAchievements().forEach(item => {
    pageContent.append(
      createElement("p", `${item.unlocked ? "✓" : "○"} ${item.name}`)
    );
  });
}

function renderReleases() {
  pageContent.replaceChildren(
    createElement("h2", "Nadchodzące premiery")
  );

  const releases = getUpcomingReleases();

  if (!releases.length) {
    pageContent.append(
      createElement("p", "Brak zapisanych informacji o premierach.")
    );
  }

  releases.forEach(item => {
    pageContent.append(
      createElement("p", `${item.name} - ${item.releaseDate}`)
    );
  });
}

function renderDuplicates() {
  pageContent.replaceChildren(
    createElement("h2", "Powtarzające się modele")
  );

  const duplicates = findDuplicates();

  duplicates.forEach(group => {
    pageContent.append(
      createElement("p", `${group[0].name}: ${group.length} szt.`)
    );
  });

  if (!duplicates.length) {
    pageContent.append(createElement("p", "Nie znaleziono duplikatów."));
  }
}

function renderSearch() {
  const input = document.getElementById("mainSearch");
  const query = input.value.trim();

  if (!query) return;

  const results = filterCars(getLibrary(), { search: query });
  const webButton = createElement("button", "Szukaj w internecie");

  webButton.addEventListener("click", () => {
    window.open(getWebSearchUrl(query), "_blank", "noopener");
  });

  pageContent.replaceChildren(
    createElement("h2", "Wyniki wyszukiwania"),
    createElement("p", `Znaleziono w Twojej kolekcji: ${results.length}`),
    webButton
  );

  sortCars(results).forEach(car => {
    pageContent.append(createElement("p", car.name));
  });
}

function updateStats() {
  const stats = getStatistics();

  document.getElementById("totalCars").textContent = stats.totalCars;
  document.getElementById("totalFavorites").textContent = stats.favorites;
  document.getElementById("collectionValue").textContent =
    formatCurrency(stats.totalPurchaseValue);
}


function openPage(page) {
  navigateTo(page);

  const pages = {
    library: renderLibrary,
    wishlist: renderWishlist,
    favorites: renderFavorites,
    statistics: renderStatistics,
    achievements: renderAchievements,
    releases: renderReleases,
    duplicates: renderDuplicates,
    garage: renderLibrary,
    trash: renderTrash,
    collections: () => showMessage("Katalog kolekcji przygotujemy w kolejnym kroku."),
    scanner: () => showMessage("Skaner przygotujemy w kolejnym kroku."),
    valuation: () => showMessage("Wycena będzie korzystać z potwierdzonych danych."),
    settings: () => showMessage("Ustawienia aplikacji.")
  };

  (pages[page] || renderHome)();
}


function showMessage(message) {
  pageContent.replaceChildren(createElement("h2", message));
}

document.querySelectorAll(".module-card").forEach(button => {
  button.addEventListener("click", () => {
    console.log("Kliknięto moduł:", button.dataset.page);
    openPage(button.dataset.page);
  });
});

document.getElementById("searchButton").addEventListener("click", renderSearch);

document.getElementById("mainSearch").addEventListener("keydown", event => {
  if (event.key === "Enter") renderSearch();
});

document.getElementById("profileButton").addEventListener("click", () => {
  openPage("settings");
});

renderHome();
updateStats();

console.log("HOT WHEELS COLLECTOR: aplikacja uruchomiona.");
      
