const pages = [
  "library",
  "collections",
  "garage",
  "wishlist",
  "favorites",
  "scanner",
  "valuation",
  "statistics",
  "releases",
  "settings"
  "trash"
];

let currentPage = "library";

export function getCurrentPage() {
  return currentPage;
}

export function navigateTo(page) {
  if (!pages.includes(page)) {
    return false;
  }

  currentPage = page;

  document.dispatchEvent(
    new CustomEvent("pagechange", {
      detail: { page }
    })
  );

  return true;
}

export function getAvailablePages() {
  return [...pages];
}

export function goBack() {
  navigateTo("library");
}

export function initializeNavigation() {
  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
      navigateTo(button.dataset.page);
    });
  });
}
