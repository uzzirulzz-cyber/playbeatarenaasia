// Personal lists without accounts: favorites and recents live in localStorage
// only. Nothing is sent anywhere.

const FAV_KEY = 'magxtv:favorites';
const RECENT_KEY = 'magxtv:recents';

function read(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function write(key: string, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    /* storage full / private mode — lists just won't persist */
  }
}

export function getFavorites(): string[] {
  return read(FAV_KEY);
}

export function toggleFavorite(id: string): string[] {
  const favs = getFavorites();
  const next = favs.includes(id) ? favs.filter((f) => f !== id) : [id, ...favs];
  write(FAV_KEY, next);
  return next;
}

export function getRecents(): string[] {
  return read(RECENT_KEY);
}

export function pushRecent(id: string): string[] {
  const next = [id, ...getRecents().filter((r) => r !== id)].slice(0, 24);
  write(RECENT_KEY, next);
  return next;
}
