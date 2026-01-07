import { cn } from '@/util/cn';
import Image from 'next/image';
import Link from 'next/link';

export function Navbar() {
  return (
    <header className='fixed top-2 z-50 w-full mi '>
      <nav className='flex justify-between !px-4 '>
        <Link href={'/'} className='flex items-end gap-2'>
          <Image src={'/icon.svg'} alt='Marque Exports' width={40} height={40} />
          <span className={cn('font-shrikhand text-brand', ' flex flex-col items-end')}>
            <span className='text-lg leading-none'>Marque</span>
            <span className='text-xs leading-none '>Exports</span>
          </span>
        </Link>
        <ul className='flex items-center gap-8 font-raleway mix-blend-difference text-white'>
          <li>
            <Link className='animated-link' href={'/about'}>
              About
            </Link>
          </li>
          <li>
            <Link className='animated-link' href={'/products'}>
              Products
            </Link>
          </li>
          <li>
            <Link className='animated-link' href={'/faq'}>
              FAQ
            </Link>
          </li>
          <li>
            <Link className='animated-link' href={'/contact-us'}>
              Contact Us
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
