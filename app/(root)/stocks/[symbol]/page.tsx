import TradingViewWidget from "@/components/TradingViewWidget";
import WatchlistButton from "@/components/WatchlistButton";
import {
    BASELINE_WIDGET_CONFIG,
    CANDLE_CHART_WIDGET_CONFIG,
    COMPANY_FINANCIALS_WIDGET_CONFIG,
    COMPANY_PROFILE_WIDGET_CONFIG,
    SYMBOL_INFO_WIDGET_CONFIG,
    SYMBOL_TIMELINE_WIDGET_CONFIG,
    TECHNICAL_ANALYSIS_WIDGET_CONFIG,
} from "@/lib/constants";
import { findStockBySymbol } from "@/lib/stock-catalog";
import { formatSymbolForTradingView } from "@/lib/utils";

export default async function StockDetails({ params }: StockDetailsPageProps) {
    const { symbol } = await params;
    const normalizedSymbol = symbol.toUpperCase();
    const stock = findStockBySymbol(normalizedSymbol);
    const tvSymbol = formatSymbolForTradingView(normalizedSymbol);
    const scriptUrl = `https://s3.tradingview.com/external-embedding/embed-widget-`;

    return (
        <div className="flex min-h-screen flex-col gap-8 p-4 md:p-6 lg:p-8">
            <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">
                            Stock Detail
                        </p>
                        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-white">
                            {stock?.name ?? normalizedSymbol}
                        </h1>
                        <p className="mt-2 text-sm text-gray-400">
                            {normalizedSymbol}
                            {stock ? ` • ${stock.exchange} • ${stock.type}` : ' • Live TradingView market view'}
                        </p>
                    </div>

                    <WatchlistButton
                        symbol={normalizedSymbol}
                        company={stock?.name ?? normalizedSymbol}
                        isInWatchlist={false}
                    />
                </div>
            </section>

            <section className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
                <div className="flex flex-col gap-6">
                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}symbol-info.js`}
                        config={SYMBOL_INFO_WIDGET_CONFIG(tvSymbol)}
                        height={170}
                    />

                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}advanced-chart.js`}
                        config={CANDLE_CHART_WIDGET_CONFIG(tvSymbol)}
                        className="custom-chart"
                        height={600}
                        allowExpand={true}
                    />

                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}advanced-chart.js`}
                        config={BASELINE_WIDGET_CONFIG(tvSymbol)}
                        className="custom-chart"
                        height={600}
                        allowExpand={true}
                    />
                </div>

                <div className="flex flex-col gap-6">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300">
                            Guest watchlist
                        </p>
                        <h2 className="mt-3 text-xl font-semibold text-white">Save this symbol locally</h2>
                        <p className="mt-3 text-sm leading-7 text-gray-400">
                            Add {normalizedSymbol} to your guest watchlist and keep it available in this browser
                            without creating an account. TSX and TSXV listings are supported alongside U.S. stocks.
                        </p>
                    </div>

                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}technical-analysis.js`}
                        config={TECHNICAL_ANALYSIS_WIDGET_CONFIG(tvSymbol)}
                        height={400}
                    />

                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}company-profile.js`}
                        config={COMPANY_PROFILE_WIDGET_CONFIG(tvSymbol)}
                        height={440}
                    />

                    <TradingViewWidget
                        scriptUrl={`${scriptUrl}financials.js`}
                        config={COMPANY_FINANCIALS_WIDGET_CONFIG(tvSymbol)}
                        height={800}
                    />

                    <TradingViewWidget
                        title="Symbol Timeline"
                        scriptUrl={`${scriptUrl}timeline.js`}
                        config={SYMBOL_TIMELINE_WIDGET_CONFIG(tvSymbol)}
                        height={420}
                    />
                </div>
            </section>
        </div>
    );
}
