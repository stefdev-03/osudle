export const THEME_STORAGE_KEY = 'osudle-theme';
export const THEME_EVENT = 'osudle-theme-change';

export const REDUCED_MOTION_STORAGE_KEY = 'osudle-reduced-motion';
export const REDUCED_MOTION_EVENT = 'osudle-reduced-motion-change';

export function subscribeTheme(callback: () => void): () => void {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

export function getThemeSnapshot(): boolean {
  return document.documentElement.classList.contains('dark');
}

export function getThemeServerSnapshot(): boolean {
  return false;
}

export function setThemePreference(nextIsDark: boolean): void {
  document.documentElement.classList.toggle('dark', nextIsDark);
  try {
    window.localStorage.setItem(
      THEME_STORAGE_KEY,
      nextIsDark ? 'dark' : 'light',
    );
  } catch {
    // Ignore storage write failures (e.g. private browsing).
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function subscribeReducedMotion(callback: () => void): () => void {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function handleMediaChange(event: MediaQueryListEvent) {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(REDUCED_MOTION_STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (stored === null) {
      document.documentElement.classList.toggle('reduced-motion', event.matches);
      document.documentElement.dataset.motion = event.matches
        ? 'reduced'
        : 'full';
      callback();
    }
  }

  function handleStorage(event: StorageEvent) {
    if (event.key !== REDUCED_MOTION_STORAGE_KEY) return;
    const nextReduced =
      event.newValue === 'true' ||
      (event.newValue !== 'false' && mediaQuery.matches);
    document.documentElement.classList.toggle('reduced-motion', nextReduced);
    document.documentElement.dataset.motion = nextReduced ? 'reduced' : 'full';
    callback();
  }

  window.addEventListener(REDUCED_MOTION_EVENT, callback);
  window.addEventListener('storage', handleStorage);
  mediaQuery.addEventListener('change', handleMediaChange);

  return () => {
    window.removeEventListener(REDUCED_MOTION_EVENT, callback);
    window.removeEventListener('storage', handleStorage);
    mediaQuery.removeEventListener('change', handleMediaChange);
  };
}

export function getReducedMotionSnapshot(): boolean {
  return document.documentElement.classList.contains('reduced-motion');
}

export function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function setReducedMotionPreference(nextReduced: boolean): void {
  document.documentElement.classList.toggle('reduced-motion', nextReduced);
  document.documentElement.dataset.motion = nextReduced ? 'reduced' : 'full';
  try {
    window.localStorage.setItem(
      REDUCED_MOTION_STORAGE_KEY,
      nextReduced ? 'true' : 'false',
    );
  } catch {
    // Ignore storage write failures (e.g. private browsing).
  }
  window.dispatchEvent(new Event(REDUCED_MOTION_EVENT));
}
