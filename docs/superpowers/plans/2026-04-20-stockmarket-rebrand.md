# StockMarket Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand OpenStock into a public `StockMarket` app, remove auth/account gating, replace per-user features with guest-mode watchlist behavior, and deploy it live on GitHub and Vercel.

**Architecture:** Keep the App Router shell and TradingView-based market surfaces, but remove Better Auth and server-dependent personalization from the request path. Introduce a small client-side watchlist state layer so the app stays functional without MongoDB or private market-data secrets.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, TradingView widgets, Vitest, GitHub CLI, Vercel deployment tooling.

---

### Task 1: Capture the guest watchlist behavior in tests

**Files:**
- Create: `lib/watchlist-store.ts`
- Create: `__tests__/watchlist-store.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- __tests__/watchlist-store.test.ts`
Expected: FAIL because `@/lib/watchlist-store` does not exist yet.

- [ ] **Step 3: Write minimal implementation**

```ts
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- __tests__/watchlist-store.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add __tests__/watchlist-store.test.ts lib/watchlist-store.ts
git commit -m "test: add guest watchlist helpers"
```

### Task 2: Rebrand the shell and remove auth gating

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/(root)/layout.tsx`
- Modify: `middleware/index.ts`
- Modify: `components/Header.tsx`
- Modify: `components/UserDropdown.tsx`
- Modify: `components/Footer.tsx`
- Modify: `components/DonatePopup.tsx`
- Modify: `components/SirayBanner.tsx`
- Modify: `lib/constants.ts`
- Modify: `README.md`

- [ ] **Step 1: Write the failing test**

Document the expected outcomes before editing:

```txt
- Root routes load without redirecting to /sign-in
- Header renders public navigation instead of account-only controls
- Footer/metadata say StockMarket and keep AGPL attribution
```

- [ ] **Step 2: Run targeted verification to show current behavior is wrong**

Run: `Get-Content app\\(root)\\layout.tsx, middleware\\index.ts`
Expected: shows `redirect('/sign-in')` and session-cookie enforcement.

- [ ] **Step 3: Write minimal implementation**

```txt
- Remove session lookups and redirects from root layouts/pages
- Replace account dropdown with a public header action area
- Rebrand product copy and links to StockMarket
- Keep an AGPL attribution note in the footer/README
```

- [ ] **Step 4: Run lint/build checks for the shell changes**

Run: `npm run lint`
Expected: PASS or only unrelated pre-existing warnings.

- [ ] **Step 5: Commit**

```bash
git add app components lib README.md middleware
git commit -m "feat: rebrand app and remove auth gating"
```

### Task 3: Convert watchlist flows to guest-mode client persistence

**Files:**
- Modify: `components/WatchlistButton.tsx`
- Modify: `components/watchlist/WatchlistManager.tsx`
- Modify: `app/(root)/watchlist/page.tsx`
- Create: `hooks/use-watchlist.ts`
- Modify: `components/SearchCommand.tsx`

- [ ] **Step 1: Write the failing test**

Document the expected interaction flow:

```txt
- Adding a symbol on the stock page updates local storage immediately
- /watchlist opens without signing in
- Watchlist manager renders the locally saved symbols
```

- [ ] **Step 2: Verify the current implementation fails the goal**

Run: `Get-Content components\\WatchlistButton.tsx, app\\(root)\\watchlist\\page.tsx`
Expected: shows server actions and `userId` requirements.

- [ ] **Step 3: Write minimal implementation**

```txt
- Add a small `useWatchlist` hook built on `localStorage`
- Remove server action calls from watchlist UI
- Render guest-mode messaging when the watchlist is empty
- Keep symbol sorting and TradingView watchlist rendering
```

- [ ] **Step 4: Run focused verification**

Run: `npm test -- __tests__/watchlist-store.test.ts && npm run lint`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add app components hooks lib
git commit -m "feat: add guest watchlist mode"
```

### Task 4: Simplify stock detail and market data dependencies

**Files:**
- Modify: `app/(root)/stocks/[symbol]/page.tsx`
- Modify: `components/stocks/StockSentimentCard.tsx`
- Modify: `components/watchlist/AlertsPanel.tsx`
- Modify: `components/watchlist/NewsGrid.tsx`
- Modify: `lib/actions/finnhub.actions.ts`

- [ ] **Step 1: Write the failing test**

Document the desired result:

```txt
- Stock detail pages work without auth or private AI/news services
- Market widgets still load current symbol data
- Search still returns usable stock destinations even with no API key
```

- [ ] **Step 2: Verify the current implementation depends on removed services**

Run: `Get-Content app\\(root)\\stocks\\[symbol]\\page.tsx, lib\\actions\\finnhub.actions.ts`
Expected: shows auth session lookups and provider-key assumptions.

- [ ] **Step 3: Write minimal implementation**

```txt
- Remove sentiment/alert coupling from the core stock-detail path
- Add a static fallback symbol catalog for search
- Keep TradingView widgets as the live market layer
```

- [ ] **Step 4: Run checks**

Run: `npm run lint && npm test -- __tests__/watchlist-store.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add app components lib
git commit -m "feat: make stock pages public and self-contained"
```

### Task 5: Verify, publish, and deploy

**Files:**
- Modify: `.vercel/project.json` (if created by deployment flow)
- Modify: any generated deployment config files only if needed

- [ ] **Step 1: Run final local verification**

Run: `npm install && npm run lint && npm test && npm run build`
Expected: PASS

- [ ] **Step 2: Push the branch**

Run: `git push -u origin codex/rebrand-stockmarket`
Expected: remote branch created on `acenasir/stockmarket`

- [ ] **Step 3: Merge to the publish branch if needed**

Run: `git checkout main && git merge --ff-only codex/rebrand-stockmarket`
Expected: local `main` contains the finished work

- [ ] **Step 4: Push production branch**

Run: `git push -u origin main`
Expected: GitHub repo updated

- [ ] **Step 5: Deploy to Vercel and verify**

Run:

```bash
# Use the connected Vercel deployment tooling for the current project
```

Expected: live deployment URL returned and verified with an HTTP fetch.
