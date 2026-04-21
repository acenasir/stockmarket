import Link from "next/link";

import TradingViewWidget from "@/components/TradingViewWidget";
import {
    CANADIAN_MARKET_WIDGET_CONFIG,
    CANADIAN_MARKET_OVERVIEW_WIDGET_CONFIG,
    HEATMAP_WIDGET_CONFIG,
    MARKET_DATA_WIDGET_CONFIG,
    MARKET_OVERVIEW_WIDGET_CONFIG,
    TOP_STORIES_WIDGET_CONFIG
} from "@/lib/constants";

const Home = () => {
    const scriptUrl = `https://s3.tradingview.com/external-embedding/embed-widget-`;

    return (
        <div className="flex min-h-screen home-wrapper">
            <section className="grid w-full gap-8 home-section">
                <div className="md:col-span-1 xl:col-span-1">
                    <TradingViewWidget
                        title="Market Overview"
                        scriptUrl={`${scriptUrl}market-overview.js`}
                        config={MARKET_OVERVIEW_WIDGET_CONFIG}
                        className="custom-chart"
                        height={600}
                    />
                </div>
                <div className="md-col-span xl:col-span-2">
                    <TradingViewWidget
                        title="Stock Heatmap"
                        scriptUrl={`${scriptUrl}stock-heatmap.js`}
                        config={HEATMAP_WIDGET_CONFIG}
                        height={600}
                    />
                </div>
            </section>
            <section className="grid w-full gap-8 home-section">
                <div className="h-full md:col-span-1 xl:col-span-2">
                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}market-quotes.js`}
                        config={MARKET_DATA_WIDGET_CONFIG}
                        height={600}
                    />
                </div>
                <div className="h-full md:col-span-1 xl:col-span-1">
                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}timeline.js`}
                        config={TOP_STORIES_WIDGET_CONFIG}
                        height={600}
                    />
                </div>
            </section>
            <section className="grid w-full gap-8 home-section">
                <div className="md:col-span-1 xl:col-span-1">
                    <TradingViewWidget
                        title="Canadian Market Overview"
                        scriptUrl={`${scriptUrl}market-overview.js`}
                        config={CANADIAN_MARKET_OVERVIEW_WIDGET_CONFIG}
                        className="custom-chart"
                        height={600}
                    />
                </div>
                <div className="h-full md:col-span-1 xl:col-span-2">
                    <TradingViewWidget
                        title="Canadian Leaders"
                        scriptUrl={`${scriptUrl}market-quotes.js`}
                        config={CANADIAN_MARKET_WIDGET_CONFIG}
                        height={600}
                    />
                </div>
            </section>
            <section className="mt-8 grid gap-6 lg:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Guest Mode</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">No login required</h2>
                    <p className="mt-3 text-sm leading-7 text-gray-400">
                        Explore current market widgets, open individual stock pages, and keep your own watchlist in
                        this browser without creating an account.
                    </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">North America</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">U.S. and Canadian market coverage</h2>
                    <p className="mt-3 text-sm leading-7 text-gray-400">
                        Dashboard, quote, heatmap, and company views are powered by TradingView embeds for a live,
                        deployment-ready market experience across Nasdaq, NYSE, TSX, and Canadian ETFs.
                    </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-400/10 via-cyan-400/10 to-blue-500/10 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-blue-300">Your Workspace</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">Build a U.S. and Canada watchlist</h2>
                    <p className="mt-3 text-sm leading-7 text-gray-300">
                        Add symbols from any stock page and keep them synced to the guest watchlist in your browser,
                        including TSX-listed Canadian names such as RY.TO, TD.TO, and SHOP.TO.
                    </p>
                    <Link
                        href="/watchlist"
                        className="mt-5 inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-gray-200"
                    >
                        Open Watchlist
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Home;
