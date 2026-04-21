import { describe, expect, it } from 'vitest';

import {
  findStockBySymbol,
  getPopularStocks,
  searchStockCatalog,
} from '@/lib/stock-catalog';

describe('stock catalog', () => {
  it('includes Canadian listings in the popular stock set', () => {
    const symbols = getPopularStocks(15).map((stock) => stock.symbol);

    expect(symbols).toContain('RY.TO');
    expect(symbols).toContain('SHOP.TO');
  });

  it('finds Canadian listings case-insensitively', () => {
    expect(findStockBySymbol('ry.to')).toMatchObject({
      symbol: 'RY.TO',
      exchange: 'TSX',
    });
  });

  it('searches Canadian companies and TSX listings', () => {
    expect(searchStockCatalog('royal bank').map((stock) => stock.symbol)).toContain('RY.TO');
    expect(searchStockCatalog('tsx').map((stock) => stock.symbol)).toContain('TD.TO');
  });
});
