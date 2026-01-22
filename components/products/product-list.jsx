'use client';
import { useSearchParams } from 'next/navigation';
import { GET_PRODUCTS_BY_MATERIAL } from './get-products';
import Image from 'next/image';
import { cn } from '@/util/cn';
import './product.css';
import Link from 'next/link';

export function ProductList() {
  const searchParams = useSearchParams();
  const activeFilter = searchParams.get('material') ?? 'all';

  const products = GET_PRODUCTS_BY_MATERIAL(activeFilter);
  return (
    <section className={cn('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6', '!mb-8 ')}>
      {products.map((p, i) => (
        <Link key={i} href={`/products/${p.material}-${p.name}`}>
          <div className={cn('product-card', 'relative h-100 border border-zinc-300')}>
            <Image
              src={p.src}
              alt={`product ${p.material} ${p.name}`}
              fill
              sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
              className='product-img !object-cover'
              loading='lazy'
              placeholder='blur'
            />
            <div className='product-img-overlay'>
              <div>
                <p>
                  {p.material} {p.name}
                </p>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}
