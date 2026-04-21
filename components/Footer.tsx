import Link from 'next/link';

import BrandMark from '@/components/BrandMark';

const Footer = () => {
    return (
        <footer className="border-t border-white/10 bg-slate-950 text-white">
            <div className="container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr]">
                <div className="space-y-5">
                    <BrandMark subtitle="Guest-mode market dashboard" />
                    <p className="max-w-2xl text-sm leading-7 text-gray-400">
                        StockMarket is a rebranded self-hosted fork of the AGPL-licensed OpenStock project.
                        This deployment keeps the experience public, removes login gating, and focuses on live
                        market dashboards, public stock pages, and a guest watchlist.
                    </p>
                    <p className="text-sm text-gray-500">
                        Market widgets are provided by TradingView. This app is for research and educational use
                        only and is not financial advice.
                    </p>
                </div>

                <div className="grid gap-3 text-sm text-gray-400">
                    <Link href="/about" className="transition-colors hover:text-white">
                        About
                    </Link>
                    <Link
                        href="https://github.com/acenasir/stockmarket"
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors hover:text-white"
                    >
                        Source Code
                    </Link>
                    <Link
                        href="https://github.com/Open-Dev-Society/OpenStock"
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors hover:text-white"
                    >
                        Upstream Project
                    </Link>
                    <Link
                        href="https://www.gnu.org/licenses/agpl-3.0.html"
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors hover:text-white"
                    >
                        AGPL-3.0 License
                    </Link>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="container flex flex-col gap-2 py-4 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                    <span>© {new Date().getFullYear()} StockMarket.</span>
                    <span>
                        Includes and builds on AGPL-licensed work from Open Dev Society&apos;s OpenStock.
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
