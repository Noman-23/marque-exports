'use client';
import { cn } from '@/util/cn';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

export function AnimatedHeading({
  children,
  className,
  from = 100,
  start = ' 80% 50%',
  end = '+=200',
  staggerFrom = 'center',
}) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      gsap.set('.animated-text span', {
        yPercent: from,
        display: 'inline-block',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start,
          end,
          scrub: 1.5,
          toggleActions: 'play reverse play reverse',
          // id: 'animated-heading',
          // markers: true,
        },
      });

      tl.to('.animated-text span', {
        yPercent: 0,
        ease: 'power2.out',
        stagger: {
          amount: 0.25,
          from: staggerFrom,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className='animated-text'>
      <h3
        aria-label={children}
        className={cn(
          '!leading-[0.75] font-raleway font-semibold overflow-hidden',
          'text-[clamp(2.75rem,12vw,7rem)]',
          className
        )}>
        {children?.split('')?.map((ch, i) => (
          <span key={i}>{ch === ' ' ? '\u00A0' : ch}</span>
        ))}
      </h3>
    </div>
  );
}
