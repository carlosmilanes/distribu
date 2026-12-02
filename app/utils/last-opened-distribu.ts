const STORAGE_KEY = 'distribu:last-opened-slug';

/**
Reads the slug of the last-opened distribu from localStorage, or null if none was recorded yet.
*/
export function getLastOpenedDistribuSlug(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
Records the given slug as the last-opened distribu in localStorage.
*/
export function setLastOpenedDistribuSlug(slug: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, slug);
  } catch {
    // localStorage may be unavailable (e.g. private browsing); last-opened tracking is best-effort.
  }
}
