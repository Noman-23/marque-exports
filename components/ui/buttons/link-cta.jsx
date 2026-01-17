import { cn } from '@/util/cn';
import Link from 'next/link';

export function LinkCta({ href, children }) {
  return (
    <Link href={href}>
      <span
        className={cn(
          'bg-brand-500 hover:bg-brand-700 text-zinc-50',
          '!px-6 !py-3 text-xl font-semibold transition-colors'
        )}>
        {children}
      </span>
    </Link>
  );
}
