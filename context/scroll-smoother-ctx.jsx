'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import ScrollSmoother from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export function ScrollSmootherProvider({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    if (window.innerWidth < 768) return; // disable on mobile

    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.2,
      effects: true,
      normalizeScroll: true,
    });

    return () => smoother.kill();
  }, []);

  useEffect(() => {
    ScrollSmoother.get()?.scrollTo(0, false, 'center center');
    ScrollTrigger.refresh();
  }, [pathname]);

  return (
    <div id='smooth-wrapper'>
      <div id='smooth-content' className='flex flex-col min-h-screen'>
        {children}
      </div>
    </div>
  );
}
