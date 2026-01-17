import { cn } from '@/util/cn';
import Link from 'next/link';
import { LinkCta } from './ui/buttons/link-cta';

export default function ContactNow() {
  return (
    <section
      className={cn(
        'container !max-w-6xl',
        '!my-20 !mx-auto !px-2 xl:!px-0',
        'flex justify-between gap-8 sm:gap-4 items-center flex-wrap '
      )}>
      <div className='text-brand-500 uppercase font-josefin'>
        <h4 className={cn('text-[clamp(1.5rem,1.4rem+1.2vw,2.5rem)]', ' font-semibold !mb-1 ')}>
          Found Something Interesting?
        </h4>
        <h5 className={cn('text-[clamp(1rem,0.7rem+1.4vw,2rem)] font-josefin text-zinc-900')}>
          WE CAN MAKE ANYTHING YOU CAN IMAGINE!
        </h5>
      </div>
      <LinkCta href='/contact-us'>Contact Us Now</LinkCta>
    </section>
  );
}
