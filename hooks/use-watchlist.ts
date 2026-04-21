'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  addSymbolToWatchlist,
  readWatchlistFromStorage,
  removeSymbolFromWatchlist,
  WATCHLIST_STORAGE_KEY,
  writeWatchlistToStorage,
} from '@/lib/watchlist-store';

const WATCHLIST_UPDATED_EVENT = 'stockmarket:watchlist-updated';

function getStorage() {
  if (typeof window === 'undefined') {
    return null;
  }

  return window.localStorage;
}

function syncWatchlist(storage?: Storage | null) {
  return readWatchlistFromStorage(storage ?? getStorage());
}

export function useWatchlist() {
  const [symbols, setSymbols] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storage = getStorage();

    setSymbols(syncWatchlist(storage));
    setReady(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key && event.key !== WATCHLIST_STORAGE_KEY) {
        return;
      }

      setSymbols(syncWatchlist(storage));
    };

    const handleLocalUpdate = () => {
      setSymbols(syncWatchlist(storage));
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(WATCHLIST_UPDATED_EVENT, handleLocalUpdate);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(WATCHLIST_UPDATED_EVENT, handleLocalUpdate);
    };
  }, []);

  const broadcastUpdate = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(WATCHLIST_UPDATED_EVENT));
    }
  }, []);

  const addSymbol = useCallback(
    (symbol: string) => {
      const storage = getStorage();
      const next = addSymbolToWatchlist(syncWatchlist(storage), symbol);
      writeWatchlistToStorage(next, storage);
      setSymbols(next);
      broadcastUpdate();
      return next;
    },
    [broadcastUpdate],
  );

  const removeSymbol = useCallback(
    (symbol: string) => {
      const storage = getStorage();
      const next = removeSymbolFromWatchlist(syncWatchlist(storage), symbol);
      writeWatchlistToStorage(next, storage);
      setSymbols(next);
      broadcastUpdate();
      return next;
    },
    [broadcastUpdate],
  );

  const hasSymbol = useCallback(
    (symbol: string) => symbols.includes(symbol.trim().toUpperCase()),
    [symbols],
  );

  return useMemo(
    () => ({
      addSymbol,
      hasSymbol,
      ready,
      removeSymbol,
      symbols,
    }),
    [addSymbol, hasSymbol, ready, removeSymbol, symbols],
  );
}
