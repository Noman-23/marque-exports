import Image from 'next/image';
import banana from '@/assets/category/banana.webp';
import cactus from '@/assets/category/cactus.webp';
import eucalyptus from '@/assets/category/eucalyptus.webp';
import { cn } from '@/util/cn';
import './category.css';
import { SectionHeading } from '../ui/headings/section-heading';
import Link from 'next/link';

export function Category() {
  return (
    <section id='category' className={cn('max-w-7xl ', '!my-12 !mx-auto !px-4')}>
      <SectionHeading className={cn('!mb-0')}>Shop by Material</SectionHeading>
      <p className='text-center !mb-2 text-sm sm:text-base text-zinc-700'>
        Materials chosen with care, built for purpose
      </p>
      <div className=' grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8'>
        <Card src={banana} name='banana' />
        <Card src={cactus} name='cactus' />
        <Card src={eucalyptus} name='eucalyptus' />
      </div>
    </section>
  );
}

function Card({ src, name = '' }) {
  return (
    <Link href={`/products?material=${name}`}>
      <div className='category-card'>
        <div className='category-img '>
          <Image src={src} alt={name} fill sizes='@media (max-width: 768px) 100vw, 33vw' />
          <div className='category-img-overlay'>
            <div>
              <p>{name} leather</p>
            </div>
          </div>
        </div>
        <p className={cn('category-link', ' !mb-2 uppercase text-sm sm:text-base text-zinc-700')}>
          {name} leather
        </p>
      </div>
    </Link>
  );
}
