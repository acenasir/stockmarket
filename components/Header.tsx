import Link from 'next/link';

import BrandMark from '@/components/BrandMark';
import NavItems from '@/components/NavItems';
import SearchCommand from '@/components/SearchCommand';
import { Button } from '@/components/ui/button';
import { searchStocks } from '@/lib/actions/finnhub.actions';

const Header = async () => {
    const initialStocks = await searchStocks();

    return (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-black/75 backdrop-blur-xl">
            <div className="container flex flex-wrap items-center justify-between gap-4 py-4">
                <BrandMark />

                <nav className="hidden sm:block">
                    <NavItems initialStocks={initialStocks} />
                </nav>

                <div className="flex items-center gap-3">
                    <div className="hidden md:block">
                        <SearchCommand
                            renderAs="button"
                            label="Search Stocks"
                            initialStocks={initialStocks}
                        />
                    </div>

                    <Button asChild className="bg-white text-black hover:bg-gray-200">
                        <Link href="/watchlist">Open Watchlist</Link>
                    </Button>
                </div>
            </div>
        </header>
    );
};

export default Header;
