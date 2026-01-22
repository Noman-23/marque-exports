'use client';
import { cn } from '@/util/cn';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ChevronsLeftRight } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';

export function RevealSlider({ leftUrl, rightUrl }) {
  const container = useRef(null);
  const handle = useRef(null);
  const reveal = useRef(null);

  useGSAP(() => {
    const box = () => container.current.getBoundingClientRect();

    const setHandle = gsap.quickSetter(handle.current, 'x', 'px');
    const setClip = gsap.quickSetter(reveal.current, 'clipPath');

    const applyClip = (percent) => {
      const clip = `polygon(
      100% 0,
      100% 100%,
      ${percent}% 100%,
      ${percent}% 0
    )`;

      setClip(clip);
    };

    const move = (clientX) => {
      const rect = box();
      let percent = ((clientX - rect.left) / rect.width) * 100;

      percent = gsap.utils.clamp(0, 100, percent);

      setHandle((percent / 100) * rect.width);
      applyClip(percent);
    };

    const start = () => {
      const moveHandler = (ev) => move(ev.touches ? ev.touches[0].clientX : ev.clientX);

      const stop = () => {
        window.removeEventListener('mousemove', moveHandler);
        window.removeEventListener('mouseup', stop);
        window.removeEventListener('touchmove', moveHandler);
        window.removeEventListener('touchend', stop);
      };

      window.addEventListener('mousemove', moveHandler);
      window.addEventListener('mouseup', stop);
      window.addEventListener('touchmove', moveHandler);
      window.addEventListener('touchend', stop);
    };

    handle.current.addEventListener('mousedown', start);
    handle.current.addEventListener('touchstart', start);

    // ⭐ directly set 50%
    const setCenter = () => {
      const rect = box();
      if (!rect.width) return;

      gsap.set(handle.current, {
        xPercent: -50,
        x: rect.width / 2,
      });

      applyClip(50);
    };

    // 🔥 observe size changes
    const ro = new ResizeObserver(setCenter);
    ro.observe(container.current);

    setCenter(); // initial try

    return () => {
      ro.disconnect();
      handle.current?.removeEventListener('mousedown', start);
      handle.current?.removeEventListener('touchstart', start);
    };
  }, []);

  return (
    <section className={cn('w-full max-w-7xl   ', '!mx-auto !my-8 !px-4 ')}>
      <div ref={container} className={cn('select-none relative ', '  ')}>
        {/* always full */}
        <Image
          src={leftUrl}
          alt='bag image'
          width={1536}
          height={1020}
          className='slider-img '
          draggable={false}
        />

        {/* clipped image */}
        <div
          ref={reveal}
          className='absolute top-0 left-0 w-full h-full'
          style={{
            clipPath: 'polygon(100% 0, 100% 100%, 100% 100%, 100% 0)', // all hidden
          }}>
          <Image
            src={rightUrl}
            alt='bag image'
            width={1536}
            height={1020}
            className='slider-img '
            draggable={false}
          />
        </div>

        {/* handle */}
        <div
          ref={handle}
          className={cn(
            'flex items-center justify-center',
            'w-1 absolute top-0 bottom-0 ',
            'bg-zinc-50 cursor-grab pointer-events-auto'
          )}>
          <button
            aria-label='handle'
            className='!p-2 rounded-[50%] bg-white text-zinc-800 cursor-grab  '>
            <ChevronsLeftRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
