import { saveData, loadData } from "./storage.js";

const COLLECTIONS_KEY = "collections-progress";

export function getCollections() {
  return loadData(COLLECTIONS_KEY, []);
}

export function saveCollections(collections) {
  return saveData(COLLECTIONS_KEY, collections);
}

export function getCollection(name) {
  return getCollections().find(collection =>
    collection.name.toLowerCase() === name.toLowerCase()
  ) || null;
}

export function getCollectionsAlphabetically() {
  return [...getCollections()].sort((a, b) =>
    a.name.localeCompare(b.name, "pl")
  );
}

export function markModelOwned(collectionName, modelId, owned = true) {
  const collections = getCollections();

  const collection = collections.find(item =>
    item.name === collectionName
  );

  if (!collection) return false;

  collection.models = collection.models || [];

  const model = collection.models.find(item =>
    item.id === modelId
  );

  if (!model) return false;

  model.owned = owned;
  saveCollections(collections);

  return true;
}

export function getCollectionProgress(collectionName) {
  const collection = getCollection(collectionName);

  if (!collection) return null;

  const models = collection.models || [];
  const owned = models.filter(model => model.owned).length;

  return {
    total: models.length,
    owned,
    missing: models.length - owned,
    percentage: models.length
      ? Math.round((owned / models.length) * 100)
      : 0
  };
}
