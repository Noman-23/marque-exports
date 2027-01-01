import { AnimatedHeading } from '@/components/ui/animated-heading';
import { ScrollImage } from '@/components/ui/scroll-image';
import { cn } from '@/util/cn';

import ContactNow from '@/components/contact-now';
import { LinkCta } from '@/components/ui/buttons/link-cta';
import { CounterStat } from '@/components/ui/counter-stat';
import { Leaf, Lightbulb, ShieldCheck, Target, Zap } from 'lucide-react';
import Image from 'next/image';
import './about-us.css';

export const metadata = {
  title: 'About Us | Marque Exports',
  description:
    'Marque Exports is a trusted merchant exporter based in India, committed to sourcing and delivering high-quality vegan leather products made from plant-based, cruelty-free materials',
};

export default function AboutPage() {
  return (
    <section>
      <section className={cn('section-container !max-w-6xl', 'min-h-screen !px-2 ')}>
        <AboutHeader />
        {/* <CardsSection /> */}
        <section className='flex gap-8  flex-col lg:flex-row !my-12 '>
          <div className='flex flex-col gap-4 '>
            <CardAbout
              icon={<ShieldCheck stroke='#fff' className='size-6 xs:size-8' />}
              heading='What We Stand For'
              description=' We believe fashion and lifestyle products should not come at the cost of the planet or
            its animals. Our brand stands for ethical trade, eco-responsibility, and innovation in
            sustainable materials.'
            />
            <CardAbout
              icon={<Target stroke='#fff' className='size-6 xs:size-8' />}
              heading='Our Mission'
              description='To make sustainable fashion the global norm by exporting premium vegan leather products
            that are stylish, eco-conscious, and cruelty-free. We achieve this through ethical
            sourcing, quality control, global outreach, and partnerships with certified
            manufacturers who prioritize sustainability and innovation.'
            />

            <CardAbout
              icon={<Lightbulb stroke='#fff' className='size-6 xs:size-8' />}
              heading='OUR VISION'
              description='To lead the global transformation towards an eco-friendly and sustainable future by
            offering innovative, high-performance bio-based material solutions​'
            />
          </div>
          <Video />
        </section>

        <section
          className={cn(
            'h-[80vh] !py-8 !mx-auto  ',
            '  grid grid-cols-1 grid-rows-3  md:grid-cols-2 md:grid-rows-1 '
          )}>
          <ScrollImage
            className='bg-zinc-100 row-span-2'
            src='/store.jpg'
            alt='Store'
            start='top 35%'
          />
          <ImageCardText line1='recycle rubbish crafting' line2='Fashion Apparel' />
        </section>
        <CreativeSection />
      </section>
      <CounterSection />
      <ContactNow />
    </section>
  );
}

function AboutHeader() {
  return (
    <header>
      <div className='flex flex-col w-max  !mx-auto'>
        <h2 className='text-5xl xs:text-7xl md:text-9xl'>ABOUT US</h2>
      </div>

      <h3 className='text-brand-500 uppercase text-center text-2xl xs:text-3xl !mb-4'>
        Innovative design is our passion
      </h3>

      <div className=' grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-4 !px-2'>
        <div className='relative min-h-64'>
          <Image
            src={'/about/about-1.jpg'}
            alt='about 1'
            fill
            className='object-bottom object-cover'
            priority
            fetchPriority='high'
          />
        </div>
        <div className='flex flex-col  gap-4'>
          <p className='text-justify text-base'>
            Marque Exports is a trusted merchant exporter based in India, committed to sourcing and
            delivering high-quality vegan leather products made from plant-based, cruelty-free
            materials and environmentally responsible.. We partner with certified manufacturers to
            offer sustainable alternatives to traditional leather for the global conscious consumer.
          </p>

          <LinkCta href={'contact-us'}>CUSTOM NOW</LinkCta>
        </div>
      </div>
    </header>
  );
}

// function CardsSection() {
//   return (
//     <section
//       className={cn(
//         'grid grid-cols-1 lg:grid-cols-3 gap-4 ',
//         ' !mx-auto !py-12 !px-4   '
//         // 'md:skew-x-[-4deg]'
//       )}>
//       <Card
//         icon={<Leaf />}
//         heading='What We Stand For'
//         description=' We believe fashion and lifestyle products should not come at the cost of the planet or
//             its animals. Our brand stands for ethical trade, eco-responsibility, and innovation in
//             sustainable materials.'
//       />

//       <Card
//         icon={<Target />}
//         heading='Our Mission'
//         description='To make sustainable fashion the global norm by exporting premium vegan leather products
//             that are stylish, eco-conscious, and cruelty-free. We achieve this through ethical
//             sourcing, quality control, global outreach, and partnerships with certified
//             manufacturers who prioritize sustainability and innovation.'
//       />

//       <Card
//         icon={<Lightbulb />}
//         heading='OUR VISION'
//         description='To lead the global transformation towards an eco-friendly and sustainable future by
//             offering innovative, high-performance bio-based material solutions​'
//       />
//     </section>
//   );
// }

function Video() {
  return (
    <div className='relative h-[80vh] max-h-180  aspect-4/7'>
      <video
        autoPlay
        muted
        loop
        playsInline
        preload='auto'
        className='w-full h-full object-contain'>
        <source src='/about/marque.mp4' type='video/mp4' />
      </video>
    </div>
  );
}

function CardAbout({ icon, heading = '', description = '' }) {
  return (
    <div
      className={cn('bg-white !py-8 !px-0 xs:!px-6   ', ' xs:shadow-lg sm:max-w-[80vw] !mx-auto ')}>
      <div className=' flex items-end gap-1 xs:gap-2 !mb-4'>
        <span
          className={cn(
            'bg-brand-600 !p-3  aspect-square rounded-full ',
            'grid place-items-center'
          )}>
          {icon}
        </span>
        <h4 className={cn(' uppercase text-brand-500 text-2xl xs:text-3xl !mb-2')}>{heading}</h4>
      </div>
      <p className='text-zinc-700 leading-snug text-base  lg:text-lg text-justify'>{description}</p>
    </div>
  );
}

// function Card({ icon, heading = '', description = '' }) {
//   return (
//     <div className={cn('about-us__card', 'bg-white !py-8 !px-6 shadow-lg font-josefin ')}>
//       <h4
//         className={cn(
//           'text-center uppercase text-brand-500 text-2xl !mb-2',
//           'flex justify-center gap-2'
//         )}>
//         {icon} {heading}
//       </h4>
//       <p className='text-zinc-700 leading-snug'>{description}</p>
//     </div>
//   );
// }

function ImageCardText({ line1 = '', line2 = '', className = '' }) {
  return (
    <div
      className={cn(
        ' flex items-center !px-2 md:!px-6 ',
        'bg-zinc-100 text-brand-500 uppercase font-semibold ',
        className
      )}>
      <div>
        <AnimatedHeading
          from={200}
          className={cn(
            'text-[clamp(1.25rem,0rem+6.25vw,3rem)] md:text-[clamp(1.25rem,-0.75rem+4.1667vw,2.25rem)] !mb-6'
          )}>
          {line1}
        </AnimatedHeading>
        <AnimatedHeading
          className={cn(
            'text-[clamp(1.25rem,0rem+6.25vw,3rem)] md:text-[clamp(1.25rem,-0.75rem+4.1667vw,2.25rem)]'
          )}>
          {line2}
        </AnimatedHeading>
      </div>
    </div>
  );
}

function CreativeSection() {
  return (
    <section className='flex flex-col md:flex-row gap-4 font-josefin !my-10 '>
      <h3
        className={cn(
          'shrink-0',
          'text-[clamp(1.5rem,1.2143rem+1.4286vw,2.5rem)]',
          'leading-snug text-brand-500 font-semibold uppercase'
        )}>
        Let&apos;s be creative <br /> together
      </h3>
      <p className={cn('leading-snug md:!pl-8 text-justify text-zinc-700 text-base')}>
        Marque Exports is a trusted merchant exporter based in India, committed to sourcing and
        delivering high-quality vegan leather products made from plant-based, cruelty-free materials
        and environmentally responsible.. We partner with certified manufacturers to offer
        sustainable alternatives to traditional leather for the global conscious consumer.
      </p>
    </section>
  );
}

function CounterSection() {
  return (
    <section
      className={cn(
        'relative w-full h-80  !my-8 !mb-12 sm:-skew-y-2',
        'grid gap-4 sm:grid-cols-3 content-center',
        'text-white text-center font-josefin font-semibold uppercase'
      )}>
      <Image
        src='/about-us-bg.png'
        alt='background picture'
        fill
        className='object-bottom object-cover brightness-75 z-[-1] '
      />
      <CounterStat value={250} suffix='+' label='projects' />
      <CounterStat value={18} label='divisions' />
      <CounterStat value={173} suffix='+' label='new design' />
    </section>
  );
}
