'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useInView } from './useInView';

export function useCountUp({
  value,
  duration = 2,
  suffix = '',
  threshold = 0.4,
  once = true,
} = {}) {
  const numberRef = useRef(null);
  const animatedRef = useRef(false);

  const { ref, inView } = useInView({
    threshold,
    once,
  });

  useEffect(() => {
    if (!inView || animatedRef.current || !numberRef.current) return;

    animatedRef.current = true;

    const counter = { val: 0 };

    gsap.to(counter, {
      val: value,
      duration,
      ease: 'power4.out',
      onUpdate: () => {
        numberRef.current.textContent = Math.floor(counter.val) + suffix;
      },
    });
  }, [inView, value, duration, suffix]);

  return {
    containerRef: ref,
    numberRef,
  };
}
