import { PRODUCTS_BY_CATEGORY } from '@/assets/products';
import { GET_PRODUCTS_BY_CATEGORY_SLUG } from '@/components/products/get-products';
import { cn } from '@/util/cn';
import Image from 'next/image';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: slug };
}

export async function generateStaticParams() {
  const slugs = PRODUCTS_BY_CATEGORY.map((p) => ({
    slug: p.name,
  }));
  return slugs;
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const p = GET_PRODUCTS_BY_CATEGORY_SLUG(slug);

  if (!p) return notFound();

  return (
    <section
      className={cn(
        'max-w-6xl !mx-auto !px-4 !my-8 ',
        'flex flex-col md:flex-row gap-8',
        'md:items-center '
      )}>
      {/* <div className=' uppercase font-normal'>
        <h2 className='text-4xl !mb-4'>{p.name}</h2>
        <h3 className='text-2xl'>{p.category}</h3>
      </div> */}
      <div className={cn('product-card', 'relative grow  border border-zinc-400')}>
        <Image
          src={p.src}
          alt={`product ${p.name}`}
          // fill
          className='product-img max-h-[80vh] !object-contain object-center !mx-auto'
        />
      </div>
    </section>
  );
}
