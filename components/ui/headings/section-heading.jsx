import { cn } from '@/util/cn';

export function SectionHeading({ children, className }) {
  return (
    <h2
      className={cn(
        'text-[clamp(1.5rem,1.2143rem+1.4286vw,2.5rem)] !mb-4',
        'uppercase font-josefin text-center text-zinc-800',
        className
      )}>
      {children}
    </h2>
  );
}
