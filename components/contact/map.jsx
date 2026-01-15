'use client';
import { cn } from '@/util/cn';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';

// gsap.registerPlugin(ScrollTrigger);

export function ScrollMap({ className }) {
  const containerRef = useRef(null);
  const mapLoadedRef = useRef(false); // 🔥 no state

  useGSAP(() => {
    const element = containerRef.current;
    if (!element) return;

    // initial hidden state
    gsap.set(element, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
    });

    const animate = () => {
      if (mapLoadedRef.current) return;

      mapLoadedRef.current = true;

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
            start: 'top 50%',
            toggleActions: 'play none none',
          },
        }
      );

      // ScrollTrigger.refresh();
    };

    // expose function for iframe
    element.__animateAfterLoad = animate;

    return () => {
      delete element.__animateAfterLoad;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn('relative bg-zinc-900 overflow-hidden h-full', className)}>
      <Map
        onLoad={() => {
          containerRef.current?.__animateAfterLoad?.();
        }}
      />
    </div>
  );
}

const mapUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7441.994573495419!2d79.12112818659804!3d21.152506265426354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c7507d293487%3A0x485a871e4166f2e5!2sMarque%20exports!5e0!3m2!1sen!2sin!4v1768378802735!5m2!1sen!2sin';

function Map({ onLoad }) {
  return (
    <iframe
      src={mapUrl}
      className='w-full h-full border-0'
      loading='eager'
      allowFullScreen
      referrerPolicy='no-referrer-when-downgrade'
      onLoad={onLoad} // 🔥 native event
    />
  );
}
