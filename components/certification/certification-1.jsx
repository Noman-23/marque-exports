'use client';
import { cn } from '@/util/cn';
import { useMemo, useRef } from 'react';
import global from '@/assets/certificate/global.png';
import iso from '@/assets/certificate/iso.png';
import usda from '@/assets/certificate/usda.png';
import reach from '@/assets/certificate/reach.png';
import peta from '@/assets/certificate/peta.png';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SectionHeading } from '../ui/headings/section-heading';

const ICONS = [global, iso, usda, reach, peta];

const ELEMENTS = [...ICONS, ...ICONS];

export function CertificateSection() {
  const movingContainer = useRef();

  useGSAP(() => {
    const setupInfiniteMarqueeTimeline = () => {
      gsap.set(movingContainer.current, {
        xPercent: 0,
      });
      gsap
        .timeline({
          defaults: { ease: 'none', repeat: -1 },
        })
        .to(movingContainer.current, {
          xPercent: -50,
          duration: 20,
        })
        .set(movingContainer.current, {
          xPercent: 0,
        });
    };
    setupInfiniteMarqueeTimeline();
  });

  const list = useMemo(
    () =>
      ELEMENTS.map((src, idx) => {
        const isLast = idx === ELEMENTS.length - 1;
        return (
          <div
            key={idx}
            className={cn(
              'relative flex shrink-0 items-center justify-center',
              'h-30 sm:h-50 aspect-square',
              isLast,
              'mr-10'
            )}>
            <Image
              src={src}
              alt={`certificate-${idx + 1}`}
              height={200}
              width={200}
              className='object-contain mix-blend-color-burn'
              draggable={false}
            />
          </div>
        );
      }),
    []
  );

  return (
    <>
      <SectionHeading>Our Certification</SectionHeading>

      <section
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, #000 25% ,#000 75% ,transparent 100%)',
        }}
        className={cn('max-w-360  w-full !mx-auto  !mb-8 select-none overflow-hidden')}>
        <div ref={movingContainer} className='flex w-fit'>
          {list}
          {list}
        </div>
      </section>
    </>
  );
}
