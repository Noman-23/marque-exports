import { cn } from '@/util/cn';
import Image from 'next/image';
import Link from 'next/link';

export function Navbar() {
  return (
    <>
      <Link href={'/'}>
        <span className='fixed top-2 left-2  z-[100]'>
          <Image src={'/icon.svg'} alt='Marque Exports' className='' width={40} height={40} />
        </span>
      </Link>

      <nav
        className={cn(
          'fixed top-4  z-50 w-full',
          'flex justify-between mix-blend-difference !px-8 '
        )}>
        <Link
          href={'/'}
          className={cn('font-shrikhand text-zinc-50 translate-x-6', ' flex flex-col items-end')}>
          <span className='text-lg leading-none'>Marque</span>
          <span className='text-xs leading-none '>Exports</span>
        </Link>
        <ul className='flex items-center gap-8 font-raleway   text-white'>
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
    </>
  );
}
