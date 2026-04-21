import SearchCommand from '@/components/SearchCommand';
import TradingViewWidget from '@/components/TradingViewWidget';
import WatchlistManager from '@/components/watchlist/WatchlistManager';
import { searchStocks } from '@/lib/actions/finnhub.actions';
import { TOP_STORIES_WIDGET_CONFIG } from '@/lib/constants';

export default async function WatchlistPage() {
    const initialStocks = await searchStocks();
    const scriptUrl = `https://s3.tradingview.com/external-embedding/embed-widget-`;

    return (
        <div className="min-h-screen bg-black p-6 text-gray-100 md:p-8">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="bg-gradient-to-r from-white to-gray-500 bg-clip-text text-3xl font-bold text-transparent">
                        Guest Watchlist
                    </h1>
                    <p className="mt-1 text-gray-500">
                        Track symbols in this browser without creating an account.
                    </p>
                </div>
                <div className="flex items-center space-x-4">
                    <SearchCommand renderAs="button" label="Add Stock" initialStocks={initialStocks} />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                <div className="space-y-8 lg:col-span-3">
                    <WatchlistManager />
                </div>

                <div className="space-y-6 lg:col-span-1">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300">
                            Stored locally
                        </p>
                        <h2 className="mt-3 text-xl font-semibold text-white">Your symbols stay on this device</h2>
                        <p className="mt-3 text-sm leading-7 text-gray-400">
                            This watchlist is saved in your browser storage. Use the same browser to keep your
                            symbols available between visits, including TSX-listed names such as RY.TO, TD.TO,
                            SHOP.TO, and Canadian ETFs like XIU.TO.
                        </p>
                    </div>

                    <TradingViewWidget
                        title="Market Headlines"
                        scriptUrl={`${scriptUrl}timeline.js`}
                        config={TOP_STORIES_WIDGET_CONFIG}
                        height={520}
                    />
                </div>
            </div>
        </div>
    );
}
