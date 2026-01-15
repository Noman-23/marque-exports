import { AnimatedHeading } from '@/components/ui/animated-heading';
import { ScrollImage } from '@/components/ui/scroll-image';
import { cn } from '@/util/cn';

import './about-us.css';
import { Leaf, Lightbulb, Target } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <section>
      <section className={cn('conatainer !max-w-6xl', 'min-h-screen  !px-2 ')}>
        <Heading />
        <CardsSection />

        <section className={cn('h-screen !py-8 !mx-auto  ', '  grid grid-cols-1  md:grid-cols-2 ')}>
          <ScrollImage
            className='bg-zinc-100 '
            src='/accessory-1.jpg'
            alt='Accessories'
            start='top 35%'
          />
          <ImageCardText line1='The crafting furniture' line2='house Decoration' />
        </section>
        <section className={cn('h-screen !py-8 !mx-auto', 'grid grid-cols-1 md:grid-cols-2')}>
          <ImageCardText
            className=' row-start-2 md:row-start-1 '
            line1='recycle rubbish crafting'
            line2='Fashion Apparel'
          />
          <ScrollImage className='bg-zinc-100  ' src='/store.jpg' alt='Store' start='top 35%' />
        </section>
        <CreativeSection />
      </section>
      <CounterSection />

      <section
        className={cn(
          'container !max-w-6xl',
          '!my-20 !mx-auto !px-2 xl:!px-0',
          'flex justify-between gap-8 sm:gap-4 items-center flex-wrap '
        )}>
        <div className='text-brand-500 uppercase font-josefin'>
          <h4 className={cn('text-[clamp(1.5rem,1.4rem+1.2vw,2.5rem)]', ' font-semibold !mb-1 ')}>
            Found Something Interesting?
          </h4>
          <h5 className={cn('text-[clamp(1rem,0.7rem+1.4vw,2rem)] font-josefin')}>
            WE CAN MAKE ANYTHING YOU CAN IMAGINE!
          </h5>
        </div>
        <Link href='/contact-us'>
          <span
            className={cn(
              'bg-brand-500 hover:bg-brand-700 text-zinc-50',
              '!px-6 !py-3 text-xl font-semibold transition-colors'
            )}>
            Contact Us Now
          </span>
        </Link>
      </section>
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
      About Us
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
      <div>
        <h5 className='text-7xl leading-none sm:text-8xl'>250</h5>
        <p className='text-base leading-none sm:text-xl'>projects</p>
      </div>
      <div>
        <h5 className='text-7xl leading-none sm:text-8xl'>18</h5>
        <p className='text-base leading-none sm:text-xl'>divisions</p>
      </div>
      <div>
        <h5 className='text-7xl leading-none sm:text-8xl'>173</h5>
        <p className='text-base leading-none sm:text-xl'>new design</p>
      </div>
    </section>
  );
}
