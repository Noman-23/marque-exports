'use client';
import { cn } from '@/util/cn';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { GET_PRODUCTS_BY_CATEGORY } from './get-products';
import './product.css';

export function ProductListByCategory() {
  const searchParams = useSearchParams();
  const activeFilter = searchParams.get('category') ?? 'all';

  const products = GET_PRODUCTS_BY_CATEGORY(activeFilter);
  return (
    <section className={cn('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6', '!mb-8 ')}>
      {products.map((p, i) => (
        <Link key={i} href={`/products/category/${p.name}`}>
          <div className={cn('product-card', 'relative h-100 border border-zinc-300')}>
            <Image
              src={p.src}
              alt={`product ${p.category} ${p.name}`}
              fill
              sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
              className='product-img !object-cover'
              loading='lazy'
              placeholder='blur'
            />
            <div className='product-img-overlay'>
              <div>
                <p>{p.name}</p>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}
