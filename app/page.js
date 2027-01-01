import { CertificateSection } from '@/components/certification/certification-1';
import ContactNow from '@/components/contact-now';
import { Accessories } from '@/components/home/accessories';
import { Category } from '@/components/home/category';
import { FAQSection } from '@/components/home/faq-section';
import { HeroSection } from '@/components/home/hero-section';
import { OurValues } from '@/components/home/our-values';
import { RevealSlider } from '@/components/home/reveal-slide';
import { Sustain } from '@/components/home/sustain';
import { Testimonials } from '@/components/home/testimonials';

export const metadata = {
  title: 'Marque Exports',
  description:
    'Marque Exports is a trusted merchant exporter based in India, committed to sourcing and delivering high-quality vegan leather products made from plant-based, cruelty-free materials',
};

export default function HomePage() {
  return (
    <>
      <p className='text-center bg-zinc-900 text-zinc-100 !px-1 text-sm md:text-base'>
        premium <span className='text-xl'>VEGAN LEATHER</span> (we accept B2B, OEM and private label
        orders)
      </p>
      <HeroSection />
      <Category />
      <Accessories />
      <CertificateSection />
      <RevealSlider leftUrl={'/model-bag-1.png'} rightUrl={'/model-bag-2.png'} />
      <OurValues />
      <Sustain />
      <Testimonials />
      <FAQSection />
      <ContactNow />
    </>
  );
}
