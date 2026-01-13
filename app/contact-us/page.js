import { ContactUsForm } from '@/components/contact/contact-us-form';
import { cn } from '@/util/cn';
import Image from 'next/image';

export default function ContactUsPage() {
  return (
    <section className={cn('conatainer', 'min-h-screen !pt-16 !px-2', 'flex  justify-center ')}>
      <section className={cn('grid md:grid-cols-2 gap-8 items-center', '')}>
        <aside className='relative h-100 md:h-160'>
          <Image
            className='object-cover object-center'
            src='/accessory-1.jpg'
            alt='accessory picture'
            fill
          />
        </aside>
        <section className={cn('w-lg max-w-[96vw] md:max-w-[96%]', '!mx-auto !mb-12 md:!mb-0')}>
          <h2
            className={cn(
              'text-[clamp(1.5rem,1.2143rem+1.4286vw,2.5rem)] !mb-4',
              'uppercase font-josefin text-center text-brand'
            )}>
            Let&apos;s talk with us
          </h2>
          <ContactUsForm />
        </section>
      </section>
    </section>
  );
}
