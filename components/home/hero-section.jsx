'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useAppReadyCtx } from '@/context/app-loader-ctx';
import { cn } from '@/util/cn';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { ScrollSmoother } from 'gsap/all';

gsap.registerPlugin(ScrollSmoother);

const images = ['/home/hero/bag-1.png', '/home/hero/bag-2.png', '/home/hero/bag-3.png'];

export function HeroSection() {
  const videoRef = useRef(null);
  const baseImg = useRef(null);
  const revealWrap = useRef(null);
  const revealImg = useRef(null);

  const indexRef = useRef(0);
  const sliderTL = useRef(null);
  const autoTimer = useRef(null);

  const isAppReady = useAppReadyCtx();

  const applyClip = (percent, direction = 1) => {
    if (direction === 1) {
      // 👉 NEXT (right → left)
      revealWrap.current.style.clipPath = `
      polygon(
        100% 0,
        100% 100%,
        ${percent}% 100%,
        ${percent}% 0
      )
    `;
    } else {
      // 👉 PREV (left → right)
      revealWrap.current.style.clipPath = `
      polygon(
        0 0,
        ${100 - percent}% 0,
        ${100 - percent}% 100%,
        0 100%
      )
    `;
    }
  };

  const playSlide = (direction = 1) => {
    if (!revealWrap.current) return;

    sliderTL.current?.kill();
    autoTimer.current?.kill();

    const nextIndex =
      direction === 1
        ? (indexRef.current + 1) % images.length
        : (indexRef.current - 1 + images.length) % images.length;

    revealImg.current.src = images[nextIndex];

    // 👇 start fully hidden based on direction
    applyClip(100, direction);

    sliderTL.current = gsap.timeline({
      onComplete: () => {
        baseImg.current.src = images[nextIndex];
        indexRef.current = nextIndex;
        applyClip(100, direction);
      },
    });

    sliderTL.current.to(
      { p: 100 },
      {
        p: 0,
        duration: 1.2,
        ease: 'power2.inOut',
        onUpdate() {
          applyClip(this.targets()[0].p, direction);
        },
      }
    );

    autoTimer.current = gsap.delayedCall(4, () => playSlide(1));
  };

  useGSAP(() => {
    if (!isAppReady) return;

    applyClip(100);

    const tl = gsap.timeline();

    tl.call(() => videoRef.current.play());
    tl.to({}, { duration: 8, delay: 3 });

    tl.to(videoRef.current, {
      y: '-150%',
      duration: 1.2,
      ease: 'power2.out',
      onComplete: () => {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      },
    });

    tl.call(() => playSlide(1));

    return () => {
      tl.kill();
      sliderTL.current?.kill();
      autoTimer.current?.kill();
    };
  }, [isAppReady]);

  return (
    <section className={cn('min-h-[50vh] h-[calc(100vh-76px)]  w-screen', 'relative bg-zinc-900 ')}>
      <ScrollDown />

      <div className='absolute inset-y-1/2 -translate-y-1/2 z-25 flex w-full justify-between !px-2 md:!px-4 text-white'>
        <button aria-label='previous' onClick={() => playSlide(-1)} className='cursor-pointer'>
          <ChevronLeft size={48} className='bg-white/20 rounded-full !p-2' />
        </button>
        <button aria-label='next' onClick={() => playSlide(1)} className='cursor-pointer'>
          <ChevronRight size={48} className='bg-white/10 rounded-full !p-2' />
        </button>
      </div>
      <video ref={videoRef} className='absolute inset-0 w-full h-full object-cover z-30' muted>
        <source src='/hero.mp4' />
      </video>
      <img
        ref={baseImg}
        src={images[0]}
        alt='hero base'
        className='absolute inset-0 w-full h-full object-cover z-10 brightness-75'
        fetchPriority='high'
      />
      <div ref={revealWrap} className='absolute inset-0 z-20 brightness-75'>
        <img
          ref={revealImg}
          src={images[1]}
          alt='hero reveal'
          className='w-full h-full object-cover'
          fetchPriority='high'
        />
      </div>
    </section>
  );
}

function ScrollDown() {
  const handleScrollDown = () => {
    const smoother = ScrollSmoother.get();
    smoother?.scrollTo('#category', true, '60% center');
  };
  return (
    <button
      onClick={handleScrollDown}
      aria-label='scroll down'
      className={cn(
        'absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-2 z-40 ',
        'text-sm md:text-base lg:text-xl text-zinc-50  ',
        'flex flex-col items-center cursor-pointer'
      )}>
      Scroll Down
      <ChevronDown />
    </button>
  );
}
