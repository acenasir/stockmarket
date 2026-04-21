const STOCK_CATALOG: Stock[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'MSFT', name: 'Microsoft Corporation', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'AMZN', name: 'Amazon.com, Inc.', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'GOOGL', name: 'Alphabet Inc. Class A', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'META', name: 'Meta Platforms, Inc.', exchange: 'NASDAQ', type: 'Equity' },

  { symbol: 'RY.TO', name: 'Royal Bank of Canada', exchange: 'TSX', type: 'Equity' },
  { symbol: 'TD.TO', name: 'The Toronto-Dominion Bank', exchange: 'TSX', type: 'Equity' },
  { symbol: 'SHOP.TO', name: 'Shopify Inc.', exchange: 'TSX', type: 'Equity' },
  { symbol: 'ENB.TO', name: 'Enbridge Inc.', exchange: 'TSX', type: 'Equity' },
  { symbol: 'CNR.TO', name: 'Canadian National Railway Company', exchange: 'TSX', type: 'Equity' },
  { symbol: 'CP.TO', name: 'Canadian Pacific Kansas City Limited', exchange: 'TSX', type: 'Equity' },
  { symbol: 'BNS.TO', name: 'The Bank of Nova Scotia', exchange: 'TSX', type: 'Equity' },
  { symbol: 'BMO.TO', name: 'Bank of Montreal', exchange: 'TSX', type: 'Equity' },
  { symbol: 'VFV.TO', name: 'Vanguard S&P 500 Index ETF', exchange: 'TSX', type: 'ETF' },

  { symbol: 'TSLA', name: 'Tesla, Inc.', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'AMD', name: 'Advanced Micro Devices, Inc.', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'NFLX', name: 'Netflix, Inc.', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'PLTR', name: 'Palantir Technologies Inc.', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF Trust', exchange: 'NYSE Arca', type: 'ETF' },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust', exchange: 'NASDAQ', type: 'ETF' },
  { symbol: 'DIA', name: 'SPDR Dow Jones Industrial Average ETF Trust', exchange: 'NYSE Arca', type: 'ETF' },
  { symbol: 'IWM', name: 'iShares Russell 2000 ETF', exchange: 'NYSE Arca', type: 'ETF' },
  { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', exchange: 'NYSE Arca', type: 'ETF' },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'BAC', name: 'Bank of America Corporation', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'WFC', name: 'Wells Fargo & Company', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'GS', name: 'The Goldman Sachs Group, Inc.', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway Inc. Class B', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'V', name: 'Visa Inc.', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'MA', name: 'Mastercard Incorporated', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'COST', name: 'Costco Wholesale Corporation', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'WMT', name: 'Walmart Inc.', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'KO', name: 'The Coca-Cola Company', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'PEP', name: 'PepsiCo, Inc.', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'XOM', name: 'Exxon Mobil Corporation', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'CVX', name: 'Chevron Corporation', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'LLY', name: 'Eli Lilly and Company', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'JNJ', name: 'Johnson & Johnson', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'UNH', name: 'UnitedHealth Group Incorporated', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'PFE', name: 'Pfizer Inc.', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'ORCL', name: 'Oracle Corporation', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'CRM', name: 'Salesforce, Inc.', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'ADBE', name: 'Adobe Inc.', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'INTC', name: 'Intel Corporation', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'IBM', name: 'International Business Machines Corporation', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'SHOP', name: 'Shopify Inc.', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'BABA', name: 'Alibaba Group Holding Limited', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'TSM', name: 'Taiwan Semiconductor Manufacturing Company Limited', exchange: 'NYSE', type: 'Equity' },
  { symbol: 'ASML', name: 'ASML Holding N.V.', exchange: 'NASDAQ', type: 'Equity' },
  { symbol: 'SONY', name: 'Sony Group Corporation', exchange: 'NYSE', type: 'Equity' },

  { symbol: 'CM.TO', name: 'Canadian Imperial Bank of Commerce', exchange: 'TSX', type: 'Equity' },
  { symbol: 'CNQ.TO', name: 'Canadian Natural Resources Limited', exchange: 'TSX', type: 'Equity' },
  { symbol: 'SU.TO', name: 'Suncor Energy Inc.', exchange: 'TSX', type: 'Equity' },
  { symbol: 'TRP.TO', name: 'TC Energy Corporation', exchange: 'TSX', type: 'Equity' },
  { symbol: 'BCE.TO', name: 'BCE Inc.', exchange: 'TSX', type: 'Equity' },
  { symbol: 'XIC.TO', name: 'iShares Core S&P/TSX Capped Composite Index ETF', exchange: 'TSX', type: 'ETF' },
  { symbol: 'XIU.TO', name: 'iShares S&P/TSX 60 Index ETF', exchange: 'TSX', type: 'ETF' },
  { symbol: 'ZEB.TO', name: 'BMO Equal Weight Banks Index ETF', exchange: 'TSX', type: 'ETF' },
  { symbol: 'XEG.TO', name: 'iShares S&P/TSX Capped Energy Index ETF', exchange: 'TSX', type: 'ETF' },
];

function toSearchResult(stock: Stock): StockWithWatchlistStatus {
  return {
    ...stock,
    isInWatchlist: false,
  };
}

export function getPopularStocks(limit = 10): StockWithWatchlistStatus[] {
  return STOCK_CATALOG.slice(0, limit).map(toSearchResult);
}

export function searchStockCatalog(query?: string, limit = 15): StockWithWatchlistStatus[] {
  const trimmed = query?.trim().toUpperCase() ?? '';

  if (!trimmed) {
    return getPopularStocks(limit);
  }

  return STOCK_CATALOG.filter((stock) => {
    const haystack = `${stock.symbol} ${stock.name} ${stock.exchange}`.toUpperCase();
    return haystack.includes(trimmed);
  })
    .slice(0, limit)
    .map(toSearchResult);
}

export function findStockBySymbol(symbol: string): StockWithWatchlistStatus | null {
  const normalized = symbol.trim().toUpperCase();
  const stock = STOCK_CATALOG.find((item) => item.symbol.toUpperCase() === normalized);
  return stock ? toSearchResult(stock) : null;
}
