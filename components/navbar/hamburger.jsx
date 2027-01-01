'use client';
import { cn } from '@/util/cn';
import { NavLink } from './nav-link';
import { useEffect, useState } from 'react';

export function Hamburger() {
  const [active, setActive] = useState(false);

  // useEffect(() => {
  //   if (active) {
  //     document.body.style.overflowY = 'hidden';
  //     document.body.style.height = '100vh';
  //   } else {
  //     document.body.style.overflowY = 'auto';
  //     document.body.style.height = 'unset';
  //   }
  // }, [active]);

  return (
    <section className={cn('md:hidden')}>
      <Button onClick={() => setActive(true)} />

      <aside
        className={cn(
          'mobile-sidebar',
          'fixed left-0 top-0 h-dvh w-screen',
          'bg-zinc-950 text-zinc-50 !pt-3 !px-1',
          'flex flex-col',
          active ? 'open' : 'close'
        )}>
        <Button
          className={cn('self-end', active, '!flex-col-reverse')}
          onClick={() => setActive(false)}
        />
        <nav className=' grow'>
          <ul
            // className='hidden md:flex items-center  gap-4 lg:gap-8  text-zinc-900 '
            className={cn('text-2xl text-center', 'flex flex-col h-full justify-evenly ')}>
            <NavLink onClick={() => setActive(false)} href={'/about'}>
              About Us
            </NavLink>
            <NavLink onClick={() => setActive(false)} href={'/products/category'}>
              Products
            </NavLink>
            <NavLink onClick={() => setActive(false)} href={'/corporate-gifting'}>
              Corporate Gifting
            </NavLink>
            <NavLink onClick={() => setActive(false)} href={'/white-labelling'}>
              White Labelling
            </NavLink>
            <NavLink onClick={() => setActive(false)} href={'/contact-us'}>
              Contact Us
            </NavLink>
          </ul>
        </nav>
      </aside>
    </section>
  );
}

function Button({ className, onClick, ...props }) {
  return (
    <button
      onClick={onClick}
      className={cn('hamburger', className)}
      {...props}
      aria-label='hamburger menu'>
      <svg className='hamburger-line-1' height='3'>
        <line x1='0' y1='1' x2='100%' y2='1' stroke='currentColor' strokeWidth='3' />
      </svg>
      <svg className='hamburger-line-2' height='3'>
        <line x1='0' y1='1' x2='100%' y2='1' stroke='currentColor' strokeWidth='3' />
      </svg>
    </button>
  );
}
