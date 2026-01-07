'use client';
import { preloadAssets } from '@/util/preload-assets';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

export function SplashScreen({ onFinish }) {
  const loaderRef = useRef(null);
  const numberRef = useRef(null);

  useGSAP(() => {
    const counter = { value: 0 };
    const tl = gsap.timeline();

    const handleComplete = async () => {
      await preloadAssets();

      tl.to(counter, {
        value: 100,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => {
          if (numberRef.current) {
            numberRef.current.textContent = Math.floor(counter.value).toString();
          }
        },
      })
        .to('.number-container', { y: '200vh', duration: 0.8, ease: 'power2.in' }, '+=0.6')
        .to(loaderRef.current, {
          y: '-100%',
          duration: 0.8,
          ease: 'power4.inOut',
        })
        .to(
          '.div-grey',
          {
            y: '-100%',
            duration: 0.8,
            ease: 'power4.inOut',
          },
          '-=0.6'
        )
        .then(() => {
          onFinish();
        });
    };

    handleComplete();
  }, []);

  return (
    <>
      <div className='bg-neutral-700 fixed inset-0 h-screen z-50 div-grey'></div>
      <div
        ref={loaderRef}
        className='fixed inset-0 z-[9999] flex flex-col gap-12 items-center justify-center bg-neutral-950 text-neutral-100 font-mono'>
        <div className='number-container '>
          <span className='text-6xl font-mono' ref={numberRef}>
            0
          </span>
          %
        </div>
      </div>
    </>
  );
}
