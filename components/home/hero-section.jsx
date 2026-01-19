'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useAppReadyCtx } from '@/context/app-loader-ctx';
import { cn } from '@/util/cn';
import { ChevronDown } from 'lucide-react';
import { ScrollSmoother } from 'gsap/all';

gsap.registerPlugin(ScrollSmoother);

const images = ['/home/hero/bag-1.png', '/home/hero/bag-2.png', '/home/hero/bag-3.png'];

export function HeroSection() {
  const videoRef = useRef(null);
  const baseImg = useRef(null);
  const revealWrap = useRef(null);
  const revealImg = useRef(null);
  const isAppReady = useAppReadyCtx();

  useGSAP(() => {
    if (!isAppReady) return;

    let index = 0;

    const applyClip = (percent) => {
      revealWrap.current.style.clipPath = `
        polygon(
          100% 0,
          100% 100%,
          ${percent}% 100%,
          ${percent}% 0
        )
      `;
    };

    // hide reveal layer initially
    applyClip(100);

    const tl = gsap.timeline();

    /* -------------------------
      VIDEO PLAY PHASE
    -------------------------- */
    tl.call(() => {
      videoRef.current.play();
    });

    // wait for video duration (or fixed time)
    tl.to({}, { duration: 8, delay: 3 }); //  adjust to video length

    /* -------------------------
      VIDEO STOP + FADE
    -------------------------- */
    tl.to(videoRef.current, {
      y: '-150%',
      duration: 1.2,
      ease: 'power2.out',
      onComplete: () => {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      },
    });

    /* -------------------------
      IMAGE SLIDER LOOP
    -------------------------- */
    tl.add(() => {
      const sliderTL = gsap.timeline({ repeat: -1, repeatDelay: 4 });

      sliderTL.call(() => {
        const nextIndex = (index + 1) % images.length;

        revealImg.current.src = images[nextIndex];
        applyClip(100);

        gsap.to(
          { p: 100 },
          {
            p: 0,
            duration: 1.2,
            ease: 'power2.inOut',
            onUpdate() {
              applyClip(this.targets()[0].p);
            },
            onComplete() {
              baseImg.current.src = images[nextIndex];
              index = nextIndex;
              applyClip(100);
            },
          }
        );
      });
    });

    return () => tl.kill();
  }, [isAppReady]);

  const handleScrollDown = () => {
    const smoother = ScrollSmoother.get();
    smoother?.scrollTo('#category', true, '60% center');
  };

  return (
    <section
      className={cn(
        'min-h-[50vh] max-h-[calc(100vh-76px)] aspect-video  w-screen',
        'relative   bg-zinc-900  '
      )}>
      <button
        onClick={handleScrollDown}
        className={cn(
          'absolute bottom-0 left-1/2 -translate-x-1/2 -translate-y-2 z-40 ',
          'text-sm md:text-base lg:text-xl text-zinc-50  ',
          'flex flex-col items-center cursor-pointer'
        )}>
        Scroll Down
        <ChevronDown />
      </button>

      {/* VIDEO */}
      <video
        ref={videoRef}
        className='absolute inset-0 w-full h-full object-cover  z-30'
        muted
        playsInline
        preload='auto'>
        <source src='/hero.mp4' type='video/mp4' />
      </video>

      {/* BASE IMAGE */}
      <img
        ref={baseImg}
        src={images[0]}
        className='absolute inset-0 w-full h-full object-cover  z-10 brightness-75'
        alt='hero'
      />

      {/* REVEAL IMAGE */}
      <div
        ref={revealWrap}
        className='absolute inset-0 w-full h-full z-20 brightness-75'
        style={{
          clipPath: 'polygon(100% 0,100% 100%,100% 100%,100% 0)',
        }}>
        <img ref={revealImg} src={images[1]} className='w-full h-full object-cover ' alt='hero' />
      </div>
    </section>
  );
}
