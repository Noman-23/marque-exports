import HeroVideo from '@/components/hero-video';
import { RevealSlider } from '@/components/reveal-slide';

export default function Home() {
  return (
    <>
      <section className='!mb-8'>
        <HeroVideo />
      </section>
      <section className=' bg-zinc-50 flex items-center justify-center  '>
        <RevealSlider leftUrl={'/bag-1.jpg'} rightUrl={'/bag-3.jpg'} />
      </section>
      <section className='h-screen'></section>
    </>
  );
}
