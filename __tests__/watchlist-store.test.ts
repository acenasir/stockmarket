import { describe, expect, it } from 'vitest';

import {
  addSymbolToWatchlist,
  normalizeWatchlistSymbols,
  removeSymbolFromWatchlist,
} from '@/lib/watchlist-store';

describe('watchlist store helpers', () => {
  it('normalizes symbols, removes blanks, and deduplicates entries', () => {
    expect(normalizeWatchlistSymbols([' aapl ', 'MSFT', 'aapl', '', '  '])).toEqual([
      'AAPL',
      'MSFT',
    ]);
  });

  it('adds a symbol once and keeps the newest item first', () => {
    expect(addSymbolToWatchlist(['MSFT'], 'aapl')).toEqual(['AAPL', 'MSFT']);
  });

  it('removes a symbol case-insensitively', () => {
    expect(removeSymbolFromWatchlist(['AAPL', 'MSFT'], 'msft')).toEqual(['AAPL']);
  });
});
