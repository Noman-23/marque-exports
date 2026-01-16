import { CertificateSection } from '@/components/certification/certification-1';
import ContactNow from '@/components/contact-now';
import { FAQSection } from '@/components/faq-section';
import { HeroSection } from '@/components/hero-section';
import { RevealSlider } from '@/components/reveal-slide';
import { SectionHeading } from '@/components/ui/headings/section-heading';

export default function HomePage() {
  return (
    <>
      <section className='!mb-8 !mt-10'>
        <HeroSection />
      </section>
      {/* <section className=' bg-brand-50 flex items-center justify-center  '> */}
      <RevealSlider leftUrl={'/model-bag-1.png'} rightUrl={'/model-bag-2.png'} />
      {/* </section> */}
      <section className=''>
        <SectionHeading>Our Certification</SectionHeading>
        <CertificateSection />
      </section>
      <section className='  '>
        <SectionHeading>Frequently Asked Questions</SectionHeading>
        <FAQSection />
      </section>
      <ContactNow />
    </>
  );
}
