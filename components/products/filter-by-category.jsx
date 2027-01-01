'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FilterButton } from './filter-button';

export function FilterByCategory() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const activeFilter = searchParams.get('category') ?? 'all';

  function handleFilter(filter) {
    const params = new URLSearchParams(searchParams);
    params.set('category', filter);
    router.replace(`${pathName}?${params.toString()}`, { scroll: true });
  }

  return (
    <div className='border border-zinc-400 flex w-max !my-8 !ml-auto'>
      <FilterButton filter='all' activeFilter={activeFilter} onClick={handleFilter}>
        All Products
      </FilterButton>
      <FilterButton filter='shoes' activeFilter={activeFilter} onClick={handleFilter}>
        Footwear
      </FilterButton>
      <FilterButton filter='bags' activeFilter={activeFilter} onClick={handleFilter}>
        Bags
      </FilterButton>
      <FilterButton filter='wallets' activeFilter={activeFilter} onClick={handleFilter}>
        Wallets
      </FilterButton>
    </div>
  );
}
