import { cn } from '@/util/cn';
import Link from 'next/link';
import { EmailLink } from './ui/email-link';

export function Footer() {
  return (
    <footer className='bg-zinc-950  text-zinc-50 !px-4 sm:!px-8'>
      <section
        className={cn(
          'flex flex-col md:flex-row justify-between gap-8',
          'border-b border-neutral-600 !pt-8 !pb-4'
        )}>
        <div className=''>
          <h3 className='text-4xl !mb-2 font-shrikhand uppercase'>Marque Exports</h3>
          <p className='text-xl'>Sustainable and Vegan leathers</p>
        </div>
        <div className='font-josefin text-2xl sm:text-right'>
          <p className='!mb-2'>
            <a className='animated-link' href='tel:+91 7841815825'>
              +91 7841815825
            </a>
          </p>
          <p>
            <EmailLink value='info@marqueexports.com' />
          </p>
        </div>
      </section>
      <section
        className={cn(
          'text-zinc-400 font-josefin',
          'border-b border-neutral-600 !py-12',
          'flex justify-between gap-8 flex-col md:flex-row'
        )}>
        <section className='w-full md:w-1/2'>
          <h4 className='text-xl text-white font-semibold !mb-4'>About Us</h4>
          <p className='text-justify'>
            We believe fashion and lifestyle products should not come at the cost of the planet or
            its animals. Our brand stands for ethical trade, eco-responsibility, and innovation in
            sustainable materials.
          </p>
        </section>
        <section className='flex gap-4 justify-between flex-wrap md:flex-nowrap'>
          <div className='flex-[0_0_16rem]'>
            <h4 className='text-xl text-white font-semibold !mb-4'>Address</h4>
            <p className='text-white font-semibold'>USA</p>
            <p className='!mb-2'>250 Ashland Place, Brooklyn, New York 11217</p>
            <p className='text-white font-semibold'>INDIA</p>
            <p>Ramaji heights, Chapru square, Nagpur, Maharashtra, 440008</p>
          </div>
          <div className='shrink-0 grow md:grow-0'>
            <h4 className='text-xl text-white font-semibold !mb-4'>Follow Us</h4>
            <ul className='flex flex-row md:flex-col gap-4 md:gap-2 text-zinc-400'>
              <li>
                <a
                  className={cn('animated-link', 'hover:text-zinc-50')}
                  target='_blank'
                  href='https://www.facebook.com/share/19SodKLXi1/'>
                  Facebook
                </a>
              </li>
              <li>
                <a
                  className={cn('animated-link', 'hover:text-zinc-50')}
                  target='_blank'
                  href='https://www.instagram.com/marque_exports?igsh=MTJ6MWZ6Y2Y0ZmhwZQ=='>
                  Instagram
                </a>
              </li>
              <li>
                <a
                  className={cn('animated-link', 'hover:text-zinc-50')}
                  target='_blank'
                  href='http://www.linkedin.com/in/girish-mittal-22b829360'>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </section>
      </section>
      <section className='!py-8 text-center uppercase font-josefin'>
        <p>copyright &copy; 2024 marque exports</p>
      </section>
    </footer>
  );
}
