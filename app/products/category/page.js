import { FilterByCategory } from '@/components/products/filter-by-category';
import { ProductListByCategory } from '@/components/products/product-list-by-category';
import { SectionHeading } from '@/components/ui/headings/section-heading';
import { Suspense } from 'react';

export const metadata = {
  title: 'Materials | Marque Exports',
  description:
    'Explore our range of plant-based leather materials such as banana, cactus and eucalyptus where innovation meets responsible sourcing.',
};

export default function ProductsCategoryPage() {
  return (
    <section className='min-h-screen max-w-7xl !mx-auto !px-2 sm:!px-4'>
      <SectionHeading>Products</SectionHeading>
      <p className='text-justify max-w-5xl !mx-auto'>
        Explore our range of plant-based leather materials such as banana, cactus and eucalyptus
        where innovation meets responsible sourcing. From banana to cactus and eucalyptus, each
        material offers a distinct texture and performance profile—designed to support scalable
        production without compromising quality.
      </p>
      <Suspense fallback={<p>loading ...</p>}>
        <FilterByCategory />
      </Suspense>
      <Suspense fallback={<p>loading ...</p>}>
        <ProductListByCategory />
      </Suspense>
    </section>
  );
}
