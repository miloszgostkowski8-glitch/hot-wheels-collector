
import { loadData, saveData } from "./storage.js";
import { getLibrary } from "./library.js";

const KEY = "achievements";

const ACHIEVEMENTS = [
  { id: "first", name: "Pierwszy samochód", description: "Dodaj pierwszy model." },
  { id: "five", name: "Początkujący kolekcjoner", description: "Zbierz 5 samochodów." },
  { id: "ten", name: "Kolekcjoner", description: "Zbierz 10 samochodów." },
  { id: "twentyfive", name: "Pasja rośnie", description: "Zbierz 25 samochodów." },
  { id: "fifty", name: "Duża kolekcja", description: "Zbierz 50 samochodów." },
  { id: "hundred", name: "Legenda garażu", description: "Zbierz 100 samochodów." }
];

export function getAchievements() {
  const unlocked = loadData(KEY, []);
  const count = getLibrary().length;

  const conditions = {
    first: count >= 1,
    five: count >= 5,
    ten: count >= 10,
    twentyfive: count >= 25,
    fifty: count >= 50,
    hundred: count >= 100
  };

  const updated = ACHIEVEMENTS.map(item => ({
    ...item,
    unlocked: Boolean(conditions[item.id]) || unlocked.includes(item.id)
  }));

  saveData(KEY, updated.filter(item => item.unlocked).map(item => item.id));

  return updated;
}

export function getUnlockedCount() {
  return getAchievements().filter(item => item.unlocked).length;
}

export function getAchievementProgress() {
  const achievements = getAchievements();

  return {
    unlocked: achievements.filter(item => item.unlocked).length,
    total: achievements.length,
    percentage: Math.round(
      achievements.filter(item => item.unlocked).length /
      achievements.length * 100
    )
  };
      }
