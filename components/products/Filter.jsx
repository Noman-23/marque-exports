'use client';
import { cn } from '@/util/cn';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export function Filter() {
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
      <Button filter='all' activeFilter={activeFilter} onClick={handleFilter}>
        All Products
      </Button>
      <Button filter='cactus' activeFilter={activeFilter} onClick={handleFilter}>
        Cactus
      </Button>
      <Button filter='banana' activeFilter={activeFilter} onClick={handleFilter}>
        Banana
      </Button>
      <Button filter='eucalyptus' activeFilter={activeFilter} onClick={handleFilter}>
        Eucalyptus
      </Button>
    </div>
  );
}

function Button({ children, filter, activeFilter, onClick }) {
  return (
    <button
      className={cn(
        '!px-2 xs:!px-5 !py-1 xs:!py-2 cursor-pointer ',
        '!text-sm xs:!text-base',
        'hover:bg-brand-500 hover:text-zinc-50',
        filter === activeFilter && 'bg-zinc-900 text-zinc-50'
      )}
      onClick={() => onClick(filter)}>
      {children}
    </button>
  );
}
