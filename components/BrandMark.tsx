import Link from 'next/link';

import { cn } from '@/lib/utils';

interface BrandMarkProps {
  className?: string;
  href?: string;
  subtitle?: string;
}

export default function BrandMark({
  className,
  href = '/',
  subtitle = 'Live market dashboard',
}: BrandMarkProps) {
  return (
    <Link href={href} className={cn('inline-flex items-center gap-3', className)}>
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-blue-500 text-sm font-black text-slate-950 shadow-lg shadow-cyan-950/40">
        SM
      </span>
      <span className="flex flex-col">
        <span className="text-lg font-semibold tracking-tight text-white">StockMarket</span>
        <span className="text-xs text-gray-400">{subtitle}</span>
      </span>
    </Link>
  );
}
