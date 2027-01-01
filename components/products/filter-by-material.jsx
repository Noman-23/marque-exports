'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FilterButton } from './filter-button';

export function FilterByMaterial() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const activeFilter = searchParams.get('material') ?? 'all';

  function handleFilter(filter) {
    const params = new URLSearchParams(searchParams);
    params.set('material', filter);
    router.replace(`${pathName}?${params.toString()}`, { scroll: true });
  }

  return (
    <div className='border border-zinc-400 flex w-max !my-8 !ml-auto'>
      <FilterButton filter='all' activeFilter={activeFilter} onClick={handleFilter}>
        All Products
      </FilterButton>
      <FilterButton filter='cactus' activeFilter={activeFilter} onClick={handleFilter}>
        Cactus
      </FilterButton>
      <FilterButton filter='banana' activeFilter={activeFilter} onClick={handleFilter}>
        Banana
      </FilterButton>
      <FilterButton filter='eucalyptus' activeFilter={activeFilter} onClick={handleFilter}>
        Eucalyptus
      </FilterButton>
    </div>
  );
}
