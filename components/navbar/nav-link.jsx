'use client';

import { usePathname } from 'next/navigation';

const { cn } = require('@/util/cn');
const { default: Link } = require('next/link');

export function NavLink({ children = '', href = '', onClick }) {
  const path = usePathname();

  const isActive = path.startsWith(href);

  return (
    <li>
      <Link
        onClick={() => onClick?.()}
        className={cn('animated-link', isActive && 'active')}
        href={href}>
        {children}
      </Link>
    </li>
  );
}
