import { home_bag, home_shoe, home_wallet } from '@/assets/shop-by-category';
import Image from 'next/image';
import Link from 'next/link';

export function Accessories() {
  return (
    <section className='flex !mb-8  justify-center flex-col sm:flex-row'>
      <div className='relative cursor-pointer overflow-hidden '>
        <p className='text-zinc-50 absolute z-10 uppercase !mt-8 !ml-4'>bags</p>
        <Link href={'/products/category?category=bags'}>
          <Image
            src={home_bag}
            alt='bag'
            className='hover:scale-110 transition-all duration-700 object-cover -z-10 max-h-[75vh] sm:max-h-[80vh] '
          />
        </Link>
      </div>
      <div className='relative cursor-pointer overflow-hidden  '>
        <p className='text-zinc-50 absolute z-10 uppercase !mt-8 !ml-4'>shoes</p>
        <Link href={'/products/category?category=shoes'}>
          <Image
            src={home_shoe}
            alt='shoe'
            className=' hover:scale-110 transition-all duration-700 object-cover -z-10 max-h-[75vh] sm:max-h-[80vh]'
          />
        </Link>
      </div>

      <div className='relative cursor-pointer overflow-hidden   '>
        <p className='text-zinc-950 absolute z-10 uppercase !mt-8 !ml-4'>wallet</p>
        <Link href={'/products/category?category=wallets'}>
          <Image
            src={home_wallet}
            alt='wallet'
            className=' hover:scale-110 transition-all duration-700 object-cover -z-10 max-h-[75vh] sm:max-h-[80vh]'
          />
        </Link>
      </div>
    </section>
  );
}
