'use client';
import { cn } from '@/util/cn';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

export function ScrollImage({ className = '', src = '', alt = '', start = 'top 50%' }) {
  const containerRef = useRef(null);

  useGSAP(() => {
    const element = containerRef.current;
    if (!element) return;

    // IMPORTANT: initial hidden state
    gsap.set(element, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
    });

    // CLIP-PATH REVEAL Effect
    gsap.fromTo(
      element,
      {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
      },
      {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start,
          toggleActions: 'play none  none',
          // markers: true,
          // id: alt,
        },
      }
    );
  }, []);

  return (
    <div className={cn('relative overflow-hidden h-full', className)}>
      <Image
        ref={containerRef}
        src={src}
        fill
        alt={alt}
        className='scroll-img w-full h-auto object-cover will-change-transform'
        priority
        sizes=''
      />
    </div>
  );
}
