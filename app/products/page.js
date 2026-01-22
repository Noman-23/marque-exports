import { FilterByMaterial } from '@/components/products/filter-by-material';
import { ProductList } from '@/components/products/product-list';
import { SectionHeading } from '@/components/ui/headings/section-heading';
import { Suspense } from 'react';

export const metadata = {
  title: 'Products | Marque Exports',
  description:
    'Explore our range of plant-based leather materials where innovation meets responsible sourcing.',
};
export default function ProductsPage() {
  return (
    <section className='min-h-screen max-w-7xl !mx-auto !px-2 sm:!px-4'>
      <SectionHeading>Products</SectionHeading>
      <p className='text-justify max-w-5xl !mx-auto'>
        Explore our range of plant-based leather materials where innovation meets responsible
        sourcing. From banana to cactus and eucalyptus, each material offers a distinct texture and
        performance profile—designed to support scalable production without compromising quality.
      </p>
      <Suspense fallback={<p>loading ...</p>}>
        <FilterByMaterial />
      </Suspense>
      <Suspense fallback={<p>loading ...</p>}>
        <ProductList />
      </Suspense>
    </section>
  );
}
