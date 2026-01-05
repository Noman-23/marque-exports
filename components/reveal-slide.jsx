'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { ArrowLeftRightIcon, ChevronsLeftRight } from 'lucide-react';
import { cn } from '@/util/cn';

export function RevealSlider({ leftUrl, rightUrl }) {
  const container = useRef(null);
  const handle = useRef(null);
  const reveal = useRef(null);

  useGSAP(() => {
    const box = () => container.current.getBoundingClientRect();

    const setHandle = gsap.quickSetter(handle.current, 'x', 'px');

    // 👇 clip-path setter (string)
    const setClip = gsap.quickSetter(reveal.current, 'clipPath');

    const applyClip = (percent) => {
      // percent = handle from LEFT (0–100)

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

      percent = gsap.utils.clamp(1, 99, percent);

      // move handle
      setHandle((percent / 100) * rect.width);

      // reveal from RIGHT using clip-path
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

    // ⭐ start at 50%
    const rect = box();
    move(rect.left + rect.width / 2);

    return () => {
      handle.current?.removeEventListener('mousedown', start);
      handle.current?.removeEventListener('touchstart', start);
    };
  }, []);

  return (
    <div
      ref={container}
      className={cn('slider-container overflow-hidden mx-auto my-8 ', 'relative h-max w-max')}>
      {/* always full */}
      <Image src={leftUrl} alt='bag image' width={1920} height={1282} className='slider-img' />

      {/* clipped image */}
      <div
        ref={reveal}
        className='absolute top-0 left-0 w-full h-full'
        style={{
          clipPath: 'polygon(100% 0, 100% 100%, 100% 100%, 100% 0)', // all hidden
        }}>
        <Image src={rightUrl} alt='bag image' width={1920} height={1282} className='slider-img' />
      </div>

      {/* handle */}
      <div ref={handle} className='handle'>
        <button className='p-5 rounded-[50%] bg-white text-zinc-800 '>
          <ChevronsLeftRight size={20} />
        </button>
      </div>
    </div>
  );
}
