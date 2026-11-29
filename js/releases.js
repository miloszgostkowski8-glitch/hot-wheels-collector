import { loadData, saveData } from "./storage.js";

const RELEASES_KEY = "releases";

export function getReleases() {
  return loadData(RELEASES_KEY, []);
}

export function saveReleases(releases) {
  return saveData(RELEASES_KEY, releases);
}

export function addRelease(release) {
  const releases = getReleases();

  const newRelease = {
    id: crypto.randomUUID(),
    name: release.name || "Nieznany model",
    series: release.series || "Nieznana seria",
    year: release.year || null,
    releaseDate: release.releaseDate || null,
    image: release.image || "",
    source: release.source || "",
    verified: Boolean(release.verified)
  };

  releases.push(newRelease);
  saveReleases(releases);

  return newRelease;
}

export function removeRelease(id) {
  const updated = getReleases().filter(item => item.id !== id);
  saveReleases(updated);
}

export function getUpcomingReleases() {
  const today = new Date();

  return getReleases()
    .filter(item => item.releaseDate &&
      new Date(item.releaseDate) >= today)
    .sort((a, b) =>
      new Date(a.releaseDate) - new Date(b.releaseDate)
    );
}

export function getReleasesByYear(year) {
  return getReleases().filter(item =>
    Number(item.year) === Number(year)
  );
                                       }
