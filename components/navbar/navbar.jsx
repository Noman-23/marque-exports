import { cn } from '@/util/cn';
import Image from 'next/image';
import Link from 'next/link';
import { NavLink } from './nav-link';
import { Hamburger } from './hamburger';
import './navbar.css';

export function Navbar() {
  return (
    <nav
      className={cn(
        'fixed  z-50 w-full !py-2 !px-1 md:!px-4',
        'flex justify-between items-center',
        'border-b border-zinc-50 bg-zinc-50/20 backdrop-blur-xs'
      )}>
      <Link href={'/'} className={cn(' flex  items-center gap-2  font-shrikhand')}>
        <Image src={'/icon.svg'} alt='Marque Exports' className='' width={60} height={60} />

        <div className={cn('uppercase text-zinc-900 ', 'flex flex-col items-end')}>
          <span className='text-lg leading-none'>Marque</span>
          <span className='text-xs leading-none '>Exports</span>
        </div>
      </Link>
      <ul className='hidden md:flex items-center  gap-4 lg:gap-8  text-zinc-900 '>
        <NavLink href={'/about'}>About Us</NavLink>
        <NavLink href={'/products/category'}>Products</NavLink>
        <NavLink href={'/corporate-gifting'}>Corporate Gifting</NavLink>
        <NavLink href={'/white-labelling'}>White Labelling</NavLink>
        {/* <NavLink href={'/shop'}>Shop by Material</NavLink> */}
        <NavLink href={'/contact-us'}>Contact Us</NavLink>
      </ul>

      <Hamburger />
    </nav>
  );
}
