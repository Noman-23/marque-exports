import { CertificateSection } from '@/components/certification/certification-1';
import ContactNow from '@/components/contact-now';
import { FAQSection } from '@/components/faq-section';
import { HeroSection } from '@/components/hero-section';
import { Category } from '@/components/home/category';
import { RevealSlider } from '@/components/reveal-slide';
import { SectionHeading } from '@/components/ui/headings/section-heading';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Category />
      <CertificateSection />
      <RevealSlider leftUrl={'/model-bag-1.png'} rightUrl={'/model-bag-2.png'} />
      <FAQSection />
      <ContactNow />
    </>
  );
}
