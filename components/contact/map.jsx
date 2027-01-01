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
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3025.3686030490703!2d-73.97880350000001!3d40.68787895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25bb24b4a7fa1%3A0x13081a758e9731db!2s250%20Ashland%20Pl%2C%20Brooklyn%2C%20NY%2011217%2C%20USA!5e0!3m2!1sen!2sin!4v1769071569722!5m2!1sen!2sin';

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
