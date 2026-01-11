import { cn } from '@/util/cn';
import Image from 'next/image';

export function Certification() {
  return (
    <section className={cn('!py-8', 'marquee')}>
      <div className='marquee__track flex items-center'>
        <List />
        <List />
      </div>
    </section>
  );
}

function List() {
  return (
    <>
      <Circle>
        <Image
          src='/certificate/complaint.png'
          className='object-center inline-block w-[98%] '
          width={610}
          height={531}
          alt='Complaint certificate'
        />
      </Circle>
      <Circle>
        <Image
          src='/certificate/usda.png'
          className='object-center inline-block w-[95%] '
          width={495}
          height={504}
          alt='USDA Organic'
        />
      </Circle>
      <Circle>
        <Image
          src='/certificate/iso.png'
          className='object-center inline-block w-[85%] '
          width={435}
          height={435}
          alt='USDA Organic'
        />
      </Circle>
      <Circle>
        <Image
          src='/certificate/peta.png'
          className='object-center inline-block w-[85%] '
          width={435}
          height={435}
          alt='PETA Certified Vegan'
        />
      </Circle>
      <Circle>
        <Image
          src='/certificate/global.png'
          className='object-center  '
          width={435}
          height={435}
          alt='PETA Certified Vegan'
        />
      </Circle>
    </>
  );
}

function Circle({ children }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center relative ',
        'rounded-full w-64 aspect-square !p-6 !mx-4',
        'bg-white shadow-lg shadow-black/20'
      )}>
      {children}
    </div>
  );
}
