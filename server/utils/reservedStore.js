if (!globalThis.__reservedStore) {
  globalThis.__reservedStore = new Map();
}

export const reservedStore = globalThis.__reservedStore;

export function getReserved(slug) {
  return reservedStore.get(slug) || [];
}

export function addReserved(slug, ids) {
  const current = getReserved(slug);
  const next = Array.from(new Set([...current, ...ids]));
  reservedStore.set(slug, next);
  return next;
}