import { cn } from '@/util/cn';

export function FilterButton({ children, filter, activeFilter, onClick }) {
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
