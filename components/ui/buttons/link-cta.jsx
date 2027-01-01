import { cn } from '@/util/cn';
import Link from 'next/link';

export function LinkCta({ href, children }) {
  return (
    <Link href={href}>
      <span
        className={cn(
          'bg-brand-700 hover:bg-brand-500 text-zinc-50',
          '!px-6 !py-3 text-xl font-semibold transition-colors duration-500'
        )}>
        {children}
      </span>
    </Link>
  );
}
