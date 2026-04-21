"use client";

import React, { useState } from "react";
import { toast } from "sonner";

import { useWatchlist } from "@/hooks/use-watchlist";

interface WatchlistButtonProps {
    symbol: string;
    company: string;
    isInWatchlist?: boolean;
    showTrashIcon?: boolean;
    type?: "button" | "icon";
    onWatchlistChange?: (symbol: string, added: boolean) => void;
}

const WatchlistButton = ({
    symbol,
    company,
    isInWatchlist = false,
    showTrashIcon = false,
    type = "button",
    onWatchlistChange,
}: WatchlistButtonProps) => {
    const [loading, setLoading] = useState(false);
    const { addSymbol, hasSymbol, ready, removeSymbol } = useWatchlist();

    const added = ready ? hasSymbol(symbol) : isInWatchlist;
    const label = type === "icon" ? "" : added ? "Remove from Watchlist" : "Add to Watchlist";

    const handleClick = async (e: React.MouseEvent) => {
        e.preventDefault();

        const next = !added;
        setLoading(true);

        try {
            if (next) {
                addSymbol(symbol);
                toast.success(`${company || symbol} added to your watchlist`);
            } else {
                removeSymbol(symbol);
                toast.success(`${company || symbol} removed from your watchlist`);
            }

            onWatchlistChange?.(symbol, next);
        } catch (error) {
            console.error("Watchlist action failed:", error);
            toast.error("Failed to update watchlist");
        } finally {
            setLoading(false);
        }
    };

    if (type === "icon") {
        return (
            <button
                type="button"
                title={added ? `Remove ${symbol} from watchlist` : `Add ${symbol} to watchlist`}
                aria-label={added ? `Remove ${symbol} from watchlist` : `Add ${symbol} to watchlist`}
                className={`flex items-center justify-center rounded-full p-2 transition-all ${added ? "text-yellow-400 hover:bg-yellow-400/10" : "text-gray-400 hover:bg-white/10 hover:text-white"} ${loading ? "cursor-wait opacity-50" : ""}`}
                onClick={handleClick}
                disabled={loading}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill={added ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="h-6 w-6"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.385a.563.563 0 00-.182-.557L3.04 10.385a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345l2.125-5.111z"
                    />
                </svg>
            </button>
        );
    }

    return (
        <button
            type="button"
            className={`watchlist-btn ${added ? "watchlist-remove" : ""} ${loading ? "cursor-wait opacity-70" : ""}`}
            onClick={handleClick}
            disabled={loading}
        >
            {showTrashIcon && added ? (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="mr-2 h-5 w-5"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m-7 4v6m4-6v6m4-6v6" />
                </svg>
            ) : null}
            <span>{loading ? "Updating..." : label}</span>
        </button>
    );
};

export default WatchlistButton;
