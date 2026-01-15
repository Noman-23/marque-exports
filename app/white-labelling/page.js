import { SectionHeading } from '@/components/ui/headings/section-heading';
import Link from 'next/link';

export default function WhiteLabellingPage() {
  return (
    <div className="w-full bg-background text-foreground animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 px-4 flex flex-col items-center justify-center bg-brand-50/30 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--brand-100)_0%,_transparent_40%)] opacity-50 z-0 pointer-events-none" />
        <div className="container max-w-5xl mx-auto text-center z-10">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-shrikhand text-brand-900 mb-6 leading-tight">
            Marque Exports <br />
            <span className="text-3xl md:text-5xl font-josefin font-light text-zinc-700 block mt-4">
              Your Strategic Partner in Sustainable Fashion Manufacturing
            </span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-50 max-w-3xl mx-auto font-raleway leading-relaxed">
            At Marque Exports, we collaborate with forward-thinking fashion brands to bring responsible, high-quality collections to life. Our white-label and private-label manufacturing solutions are designed to support brands that value sustainability, craftsmanship, and long-term impact.
          </p>
          <div className="mt-10">
            <p className="text-md md:text-lg text-zinc-600 max-w-2xl mx-auto font-raleway mb-8">
              We combine ethical sourcing, thoughtful design, and precision manufacturing to help you deliver fashion that aligns with modern consumer expectations and global sustainability standards.
            </p>
            <Link
              href="/contact-us"
              className="inline-block px-8 py-3 bg-brand-500 text-white font-josefin uppercase tracking-wider hover:bg-brand-600 transition-colors duration-300 rounded shadow-lg hover:shadow-xl"
            >
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container max-w-6xl mx-auto text-center">
          <SectionHeading className="mb-16 font-bold">Our Services</SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {/* Service 1 */}
            <div className="p-8 bg-zinc-50 rounded-lg hover:shadow-lg transition-shadow duration-300 border border-zinc-100 flex flex-col items-center text-center">
              <div className="mb-6 text-brand-500">
                {/* Icon placeholder or decorative element */}
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-leaf"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>
              </div>
              <h3 className="text-2xl font-josefin font-bold text-zinc-800 mb-4">Ethical Sourcing</h3>
              <p className="text-zinc-600 font-raleway leading-relaxed flex-grow">
                We procure premium, sustainable raw materials from trusted and ethical suppliers. Our sourcing approach ensures transparency, environmental responsibility, and compliance with global standards—without compromising on quality or aesthetics.
              </p>
            </div>

            {/* Service 2 */}
            <div className="p-8 bg-zinc-50 rounded-lg hover:shadow-lg transition-shadow duration-300 border border-zinc-100 flex flex-col items-center text-center">
              <div className="mb-6 text-brand-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pencil-ruler"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" /><path d="m14.5 2.9 5 5" /><path d="m12 7 3 3" /><path d="m8 11 3 3" /><path d="m4 15 3 3" /><path d="M15 13c.5-1 2.5-3 5-3" /></svg>
              </div>
              <h3 className="text-2xl font-josefin font-bold text-zinc-800 mb-4">Design & Development</h3>
              <p className="text-zinc-600 font-raleway leading-relaxed flex-grow">
                Our experienced design and product development team works closely with your brand to translate ideas into refined, market-ready designs. From concept to sampling, we ensure every detail reflects your brand identity and values.
              </p>
            </div>

            {/* Service 3 */}
            <div className="p-8 bg-zinc-50 rounded-lg hover:shadow-lg transition-shadow duration-300 border border-zinc-100 flex flex-col items-center text-center">
              <div className="mb-6 text-brand-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-factory"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" /><path d="M17 18h1" /><path d="M12 18h1" /><path d="M7 18h1" /></svg>
              </div>
              <h3 className="text-2xl font-josefin font-bold text-zinc-800 mb-4">Manufacturing & Production</h3>
              <p className="text-zinc-600 font-raleway leading-relaxed flex-grow">
                With advanced production facilities and efficient workflows, Marque Exports delivers consistent quality at scale. We follow environmentally conscious manufacturing practices that reduce waste, optimize resources, and uphold ethical labor standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="py-20 px-4 bg-brand-50/20">
        <div className="container max-w-6xl mx-auto text-center">
          <SectionHeading className="mb-16 font-bold">Why Partner with Marque Exports?</SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-xl">1</div>
              </div>
              <div>
                <h4 className="text-xl font-josefin font-bold text-zinc-800 mb-2">Sustainability at the Core</h4>
                <p className="text-zinc-600 font-raleway">We prioritize eco-friendly materials, responsible processes, and ethical manufacturing across every stage of production.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-xl">2</div>
              </div>
              <div>
                <h4 className="text-xl font-josefin font-bold text-zinc-800 mb-2">Tailored White-Label Solutions</h4>
                <p className="text-zinc-600 font-raleway">Our services are fully customizable to suit your brand’s positioning, target market, and growth objectives.</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-xl">3</div>
              </div>
              <div>
                <h4 className="text-xl font-josefin font-bold text-zinc-800 mb-2">Industry Expertise</h4>
                <p className="text-zinc-600 font-raleway">Backed by years of experience in garment exports and global supply chains, we understand both fashion trends and operational excellence.</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex flex-col items-center text-center gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-xl">4</div>
              </div>
              <div>
                <h4 className="text-xl font-josefin font-bold text-zinc-800 mb-2">Uncompromising Quality</h4>
                <p className="text-zinc-600 font-raleway">From fabric selection to final finishing, quality control is embedded into every step of our process.</p>
              </div>
            </div>
          </div>

          {/* Feature 5 (centered) */}
          <div className="mt-12 flex justify-center">
            <div className="flex flex-col items-center text-center gap-4 max-w-2xl">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-xl">5</div>
              </div>
              <div>
                <h4 className="text-xl font-josefin font-bold text-zinc-800 mb-2">Collaborative Partnerships</h4>
                <p className="text-zinc-600 font-raleway">We believe in building long-term relationships based on transparency, reliability, and shared success.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-zinc-900 text-white text-center">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-shrikhand mb-6 text-brand-100">
            Build the Future of Responsible Fashion with Marque Exports
          </h2>
          <p className="text-lg md:text-xl font-raleway text-zinc-300 mb-10 max-w-3xl mx-auto">
            Whether you are launching a new label or scaling an existing brand, Marque Exports provides the expertise, infrastructure, and sustainable practices needed to turn your vision into reality.
          </p>
          <Link
            href="/contact-us"
            className="inline-block px-10 py-4 bg-brand-500 text-white font-josefin font-bold uppercase tracking-widest hover:bg-brand-400 transition-all duration-300 rounded transform hover:-translate-y-1 hover:shadow-2xl"
          >
            Get in Touch Today
          </Link>
          <p className="mt-6 text-sm text-zinc-500 font-josefin">
            Explore how we can support your sustainable fashion journey.
          </p>
        </div>
      </section>
    </div>
  );
}
