'use client';

import { useCountUp } from '@/hooks/useCountUp';

export function CounterStat({ value, label, suffix }) {
  const { containerRef, numberRef } = useCountUp({
    value,
    suffix,
    once: false,
  });

  return (
    <div ref={containerRef}>
      <h5 ref={numberRef} className='text-7xl leading-none sm:text-8xl'>
        0{suffix}
      </h5>
      <p className='text-base leading-none sm:text-xl'>{label}</p>
    </div>
  );
}
