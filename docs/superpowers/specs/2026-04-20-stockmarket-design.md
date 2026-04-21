# StockMarket Design

## Goal

Turn the AGPL-licensed OpenStock codebase into a rebranded, publicly accessible stock app named `StockMarket`, remove login/account gating, and deploy a live version that still shows current market information without requiring private user infrastructure.

## Product Direction

- Rebrand visible product copy, metadata, and repository references from `OpenStock` to `StockMarket`.
- Preserve required AGPL attribution in the repository and footer/about copy.
- Remove authentication flows and any route protection tied to Better Auth sessions.
- Replace user-bound watchlist behavior with guest-mode persistence in browser `localStorage`.
- Keep live market visuals powered by TradingView widgets so the deployed app works without paid per-user data plumbing.
- Drop or simplify features that depend on private APIs, background jobs, or user accounts when they would block a clean public deployment.

## Feature Scope

### Keep

- Public dashboard with market overview, heatmap, quotes, and top stories widgets.
- Search modal for navigating to stock pages.
- Public stock detail pages with charts and company widgets.
- Guest watchlist page with persistent symbols in local storage.
- Responsive navigation, footer, and polished branding.

### Replace

- Logged-in watchlist CRUD -> guest watchlist hooks/utilities.
- Personalized alerts -> informational guest-mode sidebar content.
- Server-fetched market news -> TradingView market/news widgets where possible.
- User dropdown -> public navigation controls.

### Remove

- Sign-in and sign-up pages from user flow.
- Middleware redirects to `/sign-in`.
- Better Auth session requirements in layouts and pages.
- Donation/Siray/Open Dev Society promotional UI that is unrelated to the new product brand.
- Features that require MongoDB, Kit, Gemini, or Inngest to function in the deployed app experience.

## Technical Approach

### Data Strategy

- Use TradingView embeds as the primary live-data surface because they do not require us to provision and securely store a paid market-data API key for this deployment.
- Keep search functional with a curated static symbol catalog and TradingView-compatible symbol formatting.
- Ensure the app remains useful even when no server-side market-data environment variables are configured.

### Watchlist Strategy

- Create a client-side watchlist store backed by `localStorage`.
- Normalize symbols to uppercase and de-duplicate them.
- Expose helper functions and a React hook so the stock page, header search flow, and watchlist page all use the same state model.

### Deployment Strategy

- Publish to `acenasir/stockmarket`.
- Deploy to Vercel under a project slug of `stockmarket`.
- Prefer zero-required env vars for the public app so production deployment is not blocked on secret setup.

## Risks And Mitigations

- TradingView widgets may not cover every previous server-rendered metric.
  - Mitigation: keep the user-facing experience focused on market overview, charts, symbol details, and watchlist workflows that TradingView supports well.
- Existing tests may assume auth or API-backed flows.
  - Mitigation: add focused tests for the new guest watchlist utilities and update/remove tests that no longer match the product.
- AGPL obligations must remain clear after rebranding.
  - Mitigation: keep the upstream license file and add explicit attribution in repo/docs/footer text.
