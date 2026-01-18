import { CertificateSection } from '@/components/certification/certification-1';
import ContactNow from '@/components/contact-now';
import { FAQSection } from '@/components/home/faq-section';
import { HeroSection } from '@/components/home/hero-section';
import { Category } from '@/components/home/category';
import { RevealSlider } from '@/components/home/reveal-slide';
import { SectionHeading } from '@/components/ui/headings/section-heading';
import { OurValues } from '@/components/home/our-values';
import { Sustain } from '@/components/home/sustain';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Category />
      <CertificateSection />
      <RevealSlider leftUrl={'/model-bag-1.png'} rightUrl={'/model-bag-2.png'} />
      <OurValues />
      <Sustain />
      <FAQSection />
      <ContactNow />
    </>
  );
}
