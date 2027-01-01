import { ContactUsForm } from '@/components/contact/contact-us-form';
import { ScrollMap } from '@/components/contact/map';
import { cn } from '@/util/cn';

export const metadata = {
  title: 'Contact Us | Marque Exports',
  description: 'Get in touch with Marque Exports for inquiries and support.',
};

export default function ContactUsPage() {
  return (
    <section className={cn('section-container  !px-2', 'flex  justify-center ')}>
      <section className={cn('grid md:grid-cols-2 gap-8 items-center', '!my-8')}>
        <aside
          className={cn(
            'row-start-2 md:row-start-1',
            'relative bg-zinc-900 h-100 md:h-160 md:max-h-[80vh]'
          )}>
          <ScrollMap />
        </aside>
        <section className={cn('w-lg max-w-[96vw] md:max-w-[96%]', '!mx-auto !mb-12 md:!mb-0')}>
          <h2
            className={cn(
              'text-[clamp(1.5rem,1.2143rem+1.4286vw,2.5rem)] !mb-4',
              'uppercase font-josefin text-center text-brand-600'
            )}>
            Let&apos;s talk with us
          </h2>
          <ContactUsForm />
        </section>
      </section>
    </section>
  );
}
