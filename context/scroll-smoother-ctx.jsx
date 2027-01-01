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
    const isMobile = window.innerWidth < 768;

    const smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: isMobile ? 0 : 1.2,
      effects: !isMobile,
      normalizeScroll: true,
    });

    return () => smoother.kill();
  }, []);

  useEffect(() => {
    ScrollSmoother.get()?.scrollTo(0, true, 'center center');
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
