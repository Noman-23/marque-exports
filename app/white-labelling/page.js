import { LinkCta } from '@/components/ui/buttons/link-cta';
import { SectionHeading } from '@/components/ui/headings/section-heading';
import { cn } from '@/util/cn';
import { Factory, Leaf, PencilRuler } from 'lucide-react';

export const metadata = {
  title: 'White Labelling | Marque Exports',
  description:
    'At Marque Exports, we collaborate with forward-thinking fashion brands to bring responsible, high-quality collections to life. Our white-label and private-label manufacturing solutions are designed to support brands that value sustainability, craftsmanship, and long-term impact.',
};

export default function WhiteLabellingPage() {
  return (
    <main className=''>
      <section className=' bg-accent-50 !px-4 !pt-12 !pb-8 '>
        <div className='max-w-5xl !mx-auto'>
          <h2
            className={cn(
              ' text-5xl sm:text-7xl text-zinc-900 text-center font-shrikhand ',
              '!mb-4'
            )}>
            Marque Exports
          </h2>
          <h3 className='text-2xl sm:text-3xl text-zinc-800 text-center !mb-8'>
            Your Strategic Partner in Sustainable Fashion Manufacturing
          </h3>
          <p className='text-zinc-700 text-base sm:text-xl text-justify !mb-4 leading-relaxed'>
            At Marque Exports, we collaborate with forward-thinking fashion brands to bring
            responsible, high-quality collections to life. Our white-label and private-label
            manufacturing solutions are designed to support brands that value sustainability,
            craftsmanship, and long-term impact.
          </p>
          <p className='text-zinc-700 text-base sm:text-xl text-justify leading-relaxed'>
            We combine ethical sourcing, thoughtful design, and precision manufacturing to help you
            deliver fashion that aligns with modern consumer expectations and global sustainability
            standards.
          </p>
          <div className='flex justify-center !my-8'>
            <LinkCta href={'/contact-us'}>Start Your Journey</LinkCta>
          </div>
        </div>
      </section>

      <section className=' !pt-12 !pb-16 sm:!px-8 '>
        <SectionHeading className='!mb-8 font-shrikhand'>Our Services</SectionHeading>

        <CardsSection />
      </section>

      <section className='!py-20 !px-4 '>
        <div className=' max-w-6xl !mx-auto text-center'>
          <SectionHeading className='!mb-8 font-bold'>
            Why Partner with Marque Exports?
          </SectionHeading>

          <FeatureSection />
        </div>
      </section>

      {/* CTA Section */}
      <section className={cn('!py-12 !px-4 bg-accent-100  text-center')}>
        <div className={cn(' max-w-4xl !mx-auto', 'flex flex-col gap-8')}>
          <h2 className='text-3xl md:text-4xl font-shrikhand mb-6 text-zinc-900'>
            Build the Future of Responsible Fashion with Marque Exports
          </h2>
          <p className='text-base md:text-xl text-center  text-zinc-800 mb-10 max-w-3xl !mx-auto'>
            Whether you are launching a new label or scaling an existing brand, Marque Exports
            provides the expertise, infrastructure, and sustainable practices needed to turn your
            vision into reality.
          </p>
          <LinkCta href={'/contact-us'}>Get in Touch Today</LinkCta>
          <p className='mt-6 text-base text-zinc-700 '>
            Explore how we can support your sustainable fashion journey.
          </p>
        </div>
      </section>
    </main>
  );
}

function CardsSection() {
  return (
    <section
      className={cn(
        'grid grid-cols-1 lg:grid-cols-3 gap-8 ',
        ' !mx-auto  max-w-6xl !px-4 ',
        'md:skew-x-[-4deg]'
      )}>
      <Card
        icon={<Leaf size={40} />}
        heading='Ethical Sourcing'
        description='We procure premium, sustainable raw materials from trusted and ethical suppliers. Our sourcing approach ensures transparency, environmental responsibility, and compliance with global standards—without compromising on quality or aesthetics.'
      />

      <Card
        icon={<PencilRuler size={40} />}
        heading='Design & Development'
        description='Our experienced design and product development team works closely with your brand to translate ideas into refined, market-ready designs. From concept to sampling, we ensure every detail reflects your brand identity and values.'
      />

      <Card
        icon={<Factory size={40} />}
        heading='Manufacturing & Production'
        description='With advanced production facilities and efficient workflows, Marque Exports delivers consistent quality at scale. We follow environmentally conscious manufacturing practices that reduce waste, optimize resources, and uphold ethical labor standards.'
      />
    </section>
  );
}

function Card({ icon, heading = '', description = '' }) {
  return (
    <div
      className={cn(
        'bg-white !py-8 !px-6 shadow-lg border border-transparent hover:border-brand-300 transition-all  '
      )}>
      <h4
        className={cn(
          'text-center uppercase text-brand-500 text-2xl !mb-2',
          'flex flex-col items-center justify-center gap-2'
        )}>
        <span className='border-3 border-brand-200 bg-white shadow-sm !p-5 rounded-full'>
          {icon}
        </span>
        {heading}
      </h4>
      <p className='text-zinc-700 leading-snug'>{description}</p>
    </div>
  );
}

function FeatureSection() {
  return (
    <section className='grid grid-cols-1 md:grid-cols-2 gap-4 xs:gap-8'>
      <Feature
        step={1}
        title={'Sustainability at the Core'}
        description={
          ' We prioritize eco-friendly materials, responsible processes, and ethical manufacturing across every stage of production.'
        }
      />
      <Feature
        step={2}
        title={'Tailored White-Label Solutions'}
        description={
          'Our services are fully customizable to suit your brand’s positioning, target market, and growth objectives.'
        }
      />
      <Feature
        step={3}
        title={'Industry Expertise'}
        description={
          'Backed by years of experience in garment exports and global supply chains, we understand both fashion trends and operational excellence.'
        }
      />
      <Feature
        step={4}
        title={'Uncompromising Quality'}
        description={
          'From fabric selection to final finishing, quality control is embedded into every step of our process.'
        }
      />
      <Feature
        step={5}
        title={'Collaborative Partnerships'}
        description={
          'We believe in building long-term relationships based on transparency, reliability, and shared success.'
        }
      />
    </section>
  );
}

function Feature({ step, title, description }) {
  return (
    <div
      className={cn(
        'flex flex-col items-center   gap-2 bg-zinc-200 hover:bg-zinc-300',
        ' !p-8 !px-2 xs:!px-8'
      )}>
      <h5
        className={cn(
          ' rounded-full border-2 border-brand-600 text-brand-600 font-bold text-3xl',
          'aspect-square w-20 grid  place-items-center'
        )}>
        {step}
      </h5>
      <div>
        <h4 className='text-2xl text-center  font-bold text-zinc-800 mb-2'>{title}</h4>
        <p className='text-zinc-600 text-justify text-base'>{description}</p>
      </div>
    </div>
  );
}
