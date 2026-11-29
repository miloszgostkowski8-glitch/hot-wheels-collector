import { loadData, saveData } from "./storage.js";

const USER_KEY = "current-user";

export function getCurrentUser() {
  return loadData(USER_KEY, null);
}

export function saveProfile(profile) {
  const user = {
    username: profile.username || "Kolekcjoner",
    email: profile.email || "",
    avatar: profile.avatar || "",
    createdAt: profile.createdAt || new Date().toISOString()
  };

  saveData(USER_KEY, user);
  return user;
}

export function updateProfile(changes) {
  const current = getCurrentUser() || {};
  return saveProfile({ ...current, ...changes });
}

export function logout() {
  localStorage.removeItem("hw-collector-current-user");
}

export function isLoggedIn() {
  return Boolean(getCurrentUser());
}
