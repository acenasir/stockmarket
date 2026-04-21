'use client';

import Link from 'next/link';
import React, { useMemo, useState } from 'react';
import { ArrowDownAZ, ArrowUpDown, ArrowUpZA, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useWatchlist } from '@/hooks/use-watchlist';

import TradingViewWatchlist from './TradingViewWatchlist';

export default function WatchlistManager() {
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);
    const { ready, removeSymbol, symbols } = useWatchlist();

    const toggleSort = () => {
        if (sortOrder === null) setSortOrder('asc');
        else if (sortOrder === 'asc') setSortOrder('desc');
        else setSortOrder(null);
    };

    const sortedSymbols = useMemo(() => {
        if (!sortOrder) {
            return symbols;
        }

        return [...symbols].sort((a, b) => {
            if (sortOrder === 'asc') {
                return a.localeCompare(b);
            }

            return b.localeCompare(a);
        });
    }, [sortOrder, symbols]);

    return (
        <div className="space-y-6">
            <div className="rounded-xl border border-gray-800 bg-gray-900/30 p-4 backdrop-blur-sm">
                <div className="mb-3 flex items-center justify-between">
                    <h3 className="flex items-center text-sm font-semibold uppercase tracking-wider text-gray-400">
                        <span className="mr-2">Manage Symbols</span>
                        <span className="rounded-full bg-gray-800 px-2 py-0.5 text-xs text-gray-500">
                            {sortedSymbols.length}
                        </span>
                    </h3>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={toggleSort}
                        className="h-8 px-2 text-gray-400 hover:bg-white/10 hover:text-white"
                        title={
                            sortOrder === 'asc'
                                ? 'Sorted A-Z'
                                : sortOrder === 'desc'
                                    ? 'Sorted Z-A'
                                    : 'Default Order'
                        }
                    >
                        {sortOrder === 'asc' && <ArrowDownAZ className="mr-2 h-4 w-4" />}
                        {sortOrder === 'desc' && <ArrowUpZA className="mr-2 h-4 w-4" />}
                        {sortOrder === null && <ArrowUpDown className="mr-2 h-4 w-4" />}
                        <span className="text-xs">
                            {sortOrder === 'asc' ? 'A-Z' : sortOrder === 'desc' ? 'Z-A' : 'Sort'}
                        </span>
                    </Button>
                </div>

                {!ready ? (
                    <p className="text-sm text-gray-500 italic">Loading your guest watchlist...</p>
                ) : sortedSymbols.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {sortedSymbols.map((symbol) => (
                            <div
                                key={symbol}
                                className="group flex items-center gap-2 rounded-full border border-gray-700 bg-gray-800 px-3 py-1.5 transition-all hover:bg-gray-700/80"
                            >
                                <Link href={`/stocks/${symbol}`} className="text-sm font-semibold text-white">
                                    {symbol}
                                </Link>
                                <div className="mx-1 h-4 w-px bg-gray-600" />
                                <button
                                    type="button"
                                    onClick={() => removeSymbol(symbol)}
                                    className="p-0.5 text-gray-400 transition-colors hover:text-red-400"
                                    title={`Remove ${symbol}`}
                                    aria-label={`Remove ${symbol}`}
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-3 rounded-2xl border border-dashed border-white/10 bg-black/20 p-5">
                        <p className="text-sm font-medium text-white">Your watchlist is empty.</p>
                        <p className="text-sm leading-7 text-gray-500">
                            Add a symbol from any stock page and it will stay saved in this browser.
                        </p>
                    </div>
                )}
            </div>

            <div className="min-h-[550px]">
                <TradingViewWatchlist symbols={sortedSymbols} />
            </div>
        </div>
    );
}
