import hand from '@/assets/values/hand-crafted.svg';
import carbon from '@/assets/values/carbon.svg';
import rabbit from '@/assets/values/rabbit.svg';
import plant from '@/assets/values/plant-based.svg';
import recycle from '@/assets/values/recycle.svg';

import { cn } from '@/util/cn';
import Image from 'next/image';
import { SectionHeading } from '../ui/headings/section-heading';

const VALUES = [
  {
    src: recycle,
    label: 'Sustainable',
    w: 'w-3/5',
  },
  {
    src: plant,
    label: 'Plant Based',
    w: 'w-3/5',
  },
  {
    src: carbon,
    label: 'Low Carbon Footprint',
    w: 'w-4/5',
  },
  {
    src: rabbit,
    label: 'Cruelty Free',
    w: 'w-3/5',
  },
  {
    src: hand,
    label: 'Hand Crafted',
    w: 'w-4/5',
  },
];

export function OurValues() {
  return (
    <section className='!my-16'>
      <SectionHeading>Our Values</SectionHeading>
      <div className='bg-accent-100 !py-8 !mb-8 !px-2 flex justify-between gap-4'>
        {VALUES.map((el) => (
          <Value key={el.label} src={el.src} label={el.label} w={el.w} />
        ))}
      </div>
    </section>
  );
}

function Value({ label = '', src, w }) {
  return (
    <div className='flex flex-col items-center gap-4'>
      <div
        className={cn(
          'bg-accent-500 rounded-full  relative w-[15vw] xs:w-[15vw] aspect-square',
          'flex items-center justify-center'
        )}>
        <Image src={src} alt={label} className={cn(' object-center', w)} />
      </div>
      <h5 className='text-accent-700 font-semibold text-[10px] xs:text-[1.75vw] text-center'>
        {label}
      </h5>
    </div>
  );
}
