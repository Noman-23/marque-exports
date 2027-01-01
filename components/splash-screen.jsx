'use client';
import { cn } from '@/util/cn';
import { preloadAssets } from '@/util/preload-assets';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

export function SplashScreen({ onFinish }) {
  const loaderRef = useRef(null);
  const numberRef = useRef(null);

  useGSAP(() => {
    const counter = { value: 0 };

    const tl = gsap.timeline({
      onComplete: onFinish, // 🔥 direct
    });

    preloadAssets().catch(() => {});
    tl.to(counter, {
      value: 100,
      duration: 1,
      ease: 'power2.out',
      onUpdate: () => {
        if (numberRef.current) {
          numberRef.current.textContent = Math.floor(counter.value);
        }
      },
    })
      .to('.logo-icon', { scale: 1, opacity: 1, duration: 1 }, '<')
      .to('.number-container', { y: '200vh', duration: 0.8 }, '+=0.6')
      .to(loaderRef.current, { y: '-100%', duration: 0.8 })
      .to('.div-grey', { y: '-100%', duration: 0.8 }, '-=0.6');

    tl.timeScale(1.5);
  }, []);

  return (
    <>
      <div className='bg-neutral-700 fixed inset-0 h-screen z-50 div-grey'></div>
      <div
        ref={loaderRef}
        className={cn(
          'flex flex-col gap-12 items-center justify-center',
          'fixed  inset-0 z-[9999]  bg-neutral-950 text-zinc-50 '
        )}>
        <div className={cn('logo-icon', 'relative  scale-50 opacity-50 ')}>
          <Image
            src={'/icon.svg'}
            alt='Marque exports'
            // fill
            width={200}
            height={200}
            className='object-cover'
            priority
            loading='eager'
            fetchPriority='high'
          />
        </div>
        <div className='number-container '>
          <span className='text-6xl' ref={numberRef}>
            0
          </span>
          %
        </div>
      </div>
    </>
  );
}
