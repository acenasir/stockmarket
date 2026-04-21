import Link from 'next/link';
import type { ReactNode } from 'react';

import { Github, Globe, ShieldCheck } from 'lucide-react';

export const metadata = {
    title: 'About | StockMarket',
    description: 'About the StockMarket deployment and its AGPL upstream.',
};

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-5xl px-4 pb-20">
            <section className="space-y-6 pt-12 text-center">
                <p className="text-sm uppercase tracking-[0.28em] text-emerald-300">About StockMarket</p>
                <h1 className="text-5xl font-semibold tracking-tight text-white md:text-6xl">
                    A public market dashboard built for fast access.
                </h1>
                <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-400">
                    StockMarket is a rebranded self-hosted fork of OpenStock focused on a simpler goal: public
                    access to live market widgets, stock detail pages, and a guest watchlist that works without
                    sign-in friction.
                </p>
            </section>

            <section className="mt-12 grid gap-6 md:grid-cols-3">
                <InfoCard
                    icon={<Globe className="h-6 w-6 text-cyan-300" />}
                    title="Public by default"
                    description="This deployment removes account gates so anyone can explore the dashboard and save a watchlist locally in their browser."
                />
                <InfoCard
                    icon={<ShieldCheck className="h-6 w-6 text-emerald-300" />}
                    title="Built on AGPL work"
                    description="The app preserves the upstream AGPL license obligations and credits Open Dev Society's OpenStock project as its source foundation."
                />
                <InfoCard
                    icon={<Github className="h-6 w-6 text-blue-300" />}
                    title="Source available"
                    description="You can review the source, reuse it under the same license, and deploy your own copy with your own data and styling."
                />
            </section>

            <section className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <h2 className="text-2xl font-semibold text-white">Upstream attribution</h2>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-400">
                    StockMarket includes and adapts code from the AGPL-licensed OpenStock project by Open Dev
                    Society. Per the AGPL, deployments that modify and run the software as a network service must
                    keep the license terms and make corresponding source available.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                        href="https://github.com/acenasir/stockmarket"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-gray-200"
                    >
                        View this fork
                    </Link>
                    <Link
                        href="https://github.com/Open-Dev-Society/OpenStock"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-white/30"
                    >
                        View upstream OpenStock
                    </Link>
                </div>
            </section>
        </div>
    );
}

function InfoCard({
    description,
    icon,
    title,
}: {
    description: string;
    icon: ReactNode;
    title: string;
}) {
    return (
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="mb-4 inline-flex rounded-2xl bg-white/5 p-3">{icon}</div>
            <h2 className="text-xl font-semibold text-white">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">{description}</p>
        </div>
    );
}
