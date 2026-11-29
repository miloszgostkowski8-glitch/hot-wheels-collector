import { loadData, saveData } from "./storage.js";

const SETTINGS_KEY = "settings";

const DEFAULT_SETTINGS = {
  theme: "dark",
  accentColor: "purple",
  currency: "PLN",
  language: "pl",
  notifications: true,
  animations: true,
  compactMode: false
};

export function getSettings() {
  return {
    ...DEFAULT_SETTINGS,
    ...loadData(SETTINGS_KEY, {})
  };
}

export function updateSettings(changes) {
  const settings = {
    ...getSettings(),
    ...changes
  };

  saveData(SETTINGS_KEY, settings);
  return settings;
}

export function resetSettings() {
  saveData(SETTINGS_KEY, DEFAULT_SETTINGS);
  return { ...DEFAULT_SETTINGS };
}

export function setTheme(theme) {
  if (!["dark", "light"].includes(theme)) {
    return false;
  }

  updateSettings({ theme });
  document.documentElement.dataset.theme = theme;

  return true;
}

export function setCurrency(currency) {
  updateSettings({ currency });
}

export function formatCurrency(value) {
  const settings = getSettings();

  return new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: settings.currency
  }).format(Number(value) || 0);
}
