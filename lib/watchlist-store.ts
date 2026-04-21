export const WATCHLIST_STORAGE_KEY = 'stockmarket.watchlist';

export function normalizeWatchlistSymbols(symbols: string[]): string[] {
  return Array.from(
    new Set(
      symbols
        .map((symbol) => symbol.trim().toUpperCase())
        .filter(Boolean),
    ),
  );
}

export function addSymbolToWatchlist(current: string[], symbol: string): string[] {
  const normalized = symbol.trim().toUpperCase();
  return normalizeWatchlistSymbols([normalized, ...current]);
}

export function removeSymbolFromWatchlist(current: string[], symbol: string): string[] {
  const target = symbol.trim().toUpperCase();
  return normalizeWatchlistSymbols(current).filter((item) => item !== target);
}

export function readWatchlistFromStorage(storage?: Storage | null): string[] {
  if (!storage) {
    return [];
  }

  try {
    const raw = storage.getItem(WATCHLIST_STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? normalizeWatchlistSymbols(parsed) : [];
  } catch {
    return [];
  }
}

export function writeWatchlistToStorage(symbols: string[], storage?: Storage | null) {
  if (!storage) {
    return normalizeWatchlistSymbols(symbols);
  }

  const normalized = normalizeWatchlistSymbols(symbols);
  storage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}
