import { AnimatedHeading } from '@/components/ui/animated-heading';
import { ScrollImage } from '@/components/ui/scroll-image';
import { cn } from '@/util/cn';

import './about-us.css';
import { Leaf, Lightbulb, Target } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { CounterStat } from '@/components/ui/counter-stat';
import ContactNow from '@/components/contact-now';

export default function AboutPage() {
  return (
    <section>
      <section className={cn('conatainer !max-w-6xl', 'min-h-screen  !px-2 ')}>
        <section>
          <h1 className='text-7xl md:text-9xl'>ABOUT</h1>
          <section className='grid grid-cols-1 grid-rows-[100px_1fr_2fr]  xs:grid-cols-[170px_1fr] xs:grid-rows-2  md:grid-rows-1  md:grid-cols-[200px_1fr_240px] gap-2 md:gap-4 h-140 sm:h-100 md:h-80'>
            <div className='flex flex-row xs:flex-col gap-4 justify-between'>
              <div>
                <h1 className='text-7xl md:text-9xl'>US</h1>
                <p className='text-zinc-700 uppercase text-xs md:text-base'>
                  based in nagpur, <br /> India
                </p>
              </div>
              <p className='text-zinc-600 text-xs md:text-sm uppercase'>
                eco-friendly <br />
                vegan, plant-based <br /> cruelty free materials
              </p>
            </div>
            <div className='relative '>
              <Image
                src={'/about/about-1.jpg'}
                alt='about 1'
                fill
                className='object-bottom object-cover'
              />
            </div>
            <div className='flex flex-col xs:flex-row  md:flex-col gap-4 xs:col-span-2 md:col-span-1'>
              <div className='relative w-full  grow '>
                <Image src={'/about/about-2.png'} alt='about 2' fill className='object-cover' />
              </div>
              <div className='text-justify text-sm'>
                <p>
                  Marque Exports is a trusted merchant exporter committed to sourcing and delivering
                  high-quality vegan leather products.
                </p>
                <p>
                  We partner with certified manufacturers to offer sustainable alternatives to
                  traditional leather for the global conscious consumer.
                </p>
              </div>
            </div>
          </section>
        </section>
        {/* <Heading /> */}
        <CardsSection />

        <section
          className={cn(
            'h-[80vh] !py-8 !mx-auto  ',
            '  grid grid-cols-1 grid-rows-3  md:grid-cols-2 md:grid-rows-1 '
          )}>
          <ScrollImage
            className='bg-zinc-100 row-span-2'
            src='/accessory-1.jpg'
            alt='Accessories'
            start='top 35%'
          />
          <ImageCardText line1='The crafting furniture' line2='house Decoration' />
        </section>
        <section
          className={cn(
            'h-[80vh] !py-8 !mx-auto',
            '  grid grid-cols-1 grid-rows-3  md:grid-cols-2 md:grid-rows-1'
          )}>
          <ImageCardText
            className=' row-start-3 md:row-start-1 '
            line1='recycle rubbish crafting'
            line2='Fashion Apparel'
          />
          <ScrollImage
            className='bg-zinc-100 row-span-2  '
            src='/store.jpg'
            alt='Store'
            start='top 35%'
          />
        </section>
        <CreativeSection />
      </section>
      <CounterSection />
      <ContactNow />
    </section>
  );
}

function Heading() {
  return (
    <h2
      className={cn(
        'text-[clamp(1.5rem,1.2143rem+1.4286vw,2.5rem)] !mb-4',
        'uppercase font-josefin text-center text-zinc-950'
      )}>
      Where Style Meets <br /> Compassion
    </h2>
  );
}

function CardsSection() {
  return (
    <section
      className={cn(
        'grid grid-cols-1 lg:grid-cols-3 gap-8 ',
        ' !mx-auto !my-12 ',
        'md:skew-x-[-4deg]'
      )}>
      <Card
        icon={<Leaf />}
        heading='What We Stand For'
        description=' We believe fashion and lifestyle products should not come at the cost of the planet or
            its animals. Our brand stands for ethical trade, eco-responsibility, and innovation in
            sustainable materials.'
      />

      <Card
        icon={<Target />}
        heading='Our Mission'
        description='To make sustainable fashion the global norm by exporting premium vegan leather products
            that are stylish, eco-conscious, and cruelty-free. We achieve this through ethical
            sourcing, quality control, global outreach, and partnerships with certified
            manufacturers who prioritize sustainability and innovation.'
      />

      <Card
        icon={<Lightbulb />}
        heading='OUR VISION'
        description='To lead the global transformation towards an eco-friendly and sustainable future by
            offering innovative, high-performance bio-based material solutions​'
      />
    </section>
  );
}

function Card({ icon, heading = '', description = '' }) {
  return (
    <div className={cn('about-us__card', 'bg-white !py-8 !px-6 shadow-lg font-josefin ')}>
      <h4
        className={cn(
          'text-center uppercase text-brand-500 text-2xl !mb-2',
          'flex justify-center gap-2'
        )}>
        {icon} {heading}
      </h4>
      <p className='text-zinc-700 leading-snug'>{description}</p>
    </div>
  );
}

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

      {/* <div>
        <h5 className='text-7xl leading-none sm:text-8xl'>250+</h5>
        <p className='text-base leading-none sm:text-xl'>projects</p>
      </div>
      <div>
        <h5 className='text-7xl leading-none sm:text-8xl'>18</h5>
        <p className='text-base leading-none sm:text-xl'>divisions</p>
      </div>
      <div>
        <h5 className='text-7xl leading-none sm:text-8xl'>173+</h5>
        <p className='text-base leading-none sm:text-xl'>new design</p>
      </div> */}
    </section>
  );
}
