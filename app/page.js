import { Certification } from '@/components/certification/certification';
import { FAQSection } from '@/components/faq-section';
import { HeroSection } from '@/components/hero-section';
import { RevealSlider } from '@/components/reveal-slide';

export default function Home() {
  return (
    <>
      <section className='!mb-8'>
        <HeroSection />
      </section>
      <section className=' bg-zinc-50 flex items-center justify-center  '>
        <RevealSlider leftUrl={'/model-bag-1.png'} rightUrl={'/model-bag-2.png'} />
      </section>
      <section className=''>
        <Certification />
      </section>
      <section className='h-screen flex items-center '>
        <FAQSection />
      </section>
    </>
  );
}
