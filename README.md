# StockMarket

StockMarket is a public stock dashboard built with Next.js and TradingView widgets. It provides a live market overview, searchable stock pages, and a guest watchlist saved in browser storage so the app works without login flows.

## Highlights

- Public dashboard with market overview, heatmap, quotes, and headlines
- Searchable stock pages with charts, technical analysis, company profile, and financial widgets
- Guest watchlist stored locally in the browser
- Deployed-friendly setup with no required auth or database configuration for the core experience

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- TradingView widgets
- Vitest

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run lint
npm test
npm run build
```

## Deployment Notes

The current public experience is designed to work without login, MongoDB, or private market-data keys. TradingView powers the live market widgets. Some legacy upstream files remain in the repository but are not part of the active guest-mode deployment path.

## License And Attribution

This repository is a modified fork of the AGPL-3.0 licensed [OpenStock](https://github.com/Open-Dev-Society/OpenStock) project by Open Dev Society.

- Upstream project: [Open-Dev-Society/OpenStock](https://github.com/Open-Dev-Society/OpenStock)
- License: [AGPL-3.0](./LICENSE)

If you modify and deploy this software as a network service, you must keep the AGPL terms and make the corresponding source available.
