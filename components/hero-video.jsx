'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function HeroVideo() {
  const videoRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        videoRef.current?.load();
      }
    });

    obs.observe(videoRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className='relative h-[98vh] overflow-hidden'>
      {/* fallback image */}
      {/* <Image
        src='/bag-1.jpg'
        alt=''
        fill
        priority
        className={`object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-0' : 'opacity-100'
        }`}
      /> */}

      <video
        ref={videoRef}
        className='absolute inset-0 w-full h-full object-cover'
        muted
        loop
        playsInline
        autoPlay
        preload='none'
        onLoadedData={() => setLoaded(true)}>
        <source src='/hero.webm' type='video/webm' />
        <source src='/hero.mp4' type='video/mp4' />
      </video>
    </section>
  );
}
