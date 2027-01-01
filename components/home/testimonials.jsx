'use client';

import Image from 'next/image';
import './testimonials.css';
import { Check, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const REVIEWS = [
  {
    src: '/home/testimonials/customer-1.jpg',
    name: 'Sheetal',
    city: 'Mumbai',
    review:
      'The vegan leather bag looks absolutely premium and feels very sturdy. I’ve been using it daily for work and it still looks brand new. Loved the finish and the thoughtful detailing.',
  },
  {
    src: '/home/testimonials/customer-2.jpg',
    name: 'Aditi',
    city: 'New Delhi',
    review:
      'I was honestly surprised by the quality. The bag is lightweight, stylish, and perfect for everyday use. Knowing that it’s cruelty-free makes it even better.',
  },
  {
    src: '/home/testimonials/customer-3.jpg',
    name: 'Nisha',
    city: 'Nagpur',
    review:
      'Beautiful design and very spacious! The material feels soft yet durable, and I keep getting compliments whenever I carry it. A great alternative to real leather.',
  },
];

export function Testimonials() {
  const sliderRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  // Mouse drag states
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const updateButtons = () => {
    const el = sliderRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 0);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 5);
  };

  const scrollByAmount = () => {
    const el = sliderRef.current;
    if (!el) return 300;
    return el.clientWidth;
  };

  const handlePrev = () => {
    sliderRef.current?.scrollBy({
      left: -scrollByAmount(),
      behavior: 'smooth',
    });
  };

  const handleNext = () => {
    sliderRef.current?.scrollBy({
      left: scrollByAmount(),
      behavior: 'smooth',
    });
  };

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    // Skip on mobile/tablet
    if (window.innerWidth < 768) return;

    const slider = sliderRef.current;
    if (!slider) return;

    setIsDragging(true);
    setStartX(e.pageX - slider.offsetLeft);
    setScrollLeft(slider.scrollLeft);

    // Prevent text selection while dragging
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    // Skip on mobile/tablet or if not dragging
    if (window.innerWidth < 768 || !isDragging || !sliderRef.current) return;

    const slider = sliderRef.current;
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2; // Multiply for faster drag
    slider.scrollLeft = scrollLeft - walk;

    updateButtons();
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const touch = e.touches[0];
    setIsDragging(true);
    setStartX(touch.pageX - slider.offsetLeft);
    setScrollLeft(slider.scrollLeft);
  };

  const handleTouchMove = (e) => {
    if (!isDragging || !sliderRef.current) return;

    const slider = sliderRef.current;
    const touch = e.touches[0];
    const x = touch.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;
    slider.scrollLeft = scrollLeft - walk;

    updateButtons();
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    updateButtons();
    const el = sliderRef.current;
    if (!el) return;

    el.addEventListener('scroll', updateButtons);
    window.addEventListener('resize', updateButtons);

    return () => {
      el.removeEventListener('scroll', updateButtons);
      window.removeEventListener('resize', updateButtons);
    };
  }, []);

  return (
    <section className='relative bg-zinc-100 !px-4 !pb-12'>
      <h3 className='text-2xl xs:text-3xl md:text-5xl text-center uppercase !pt-8 font-semibold'>
        Look what our customers say
      </h3>

      {/* Arrows */}
      <div className='flex justify-end gap-2 !mb-4'>
        <button
          aria-label='previous slide'
          onClick={handlePrev}
          disabled={!canPrev}
          className={`!p-2 rounded-full border ${
            canPrev ? 'hover:bg-zinc-200' : 'opacity-40 cursor-not-allowed'
          }`}>
          <ChevronLeft />
        </button>
        <button
          aria-label='next slide'
          onClick={handleNext}
          disabled={!canNext}
          className={`!p-2 rounded-full border ${
            canNext ? 'hover:bg-zinc-200' : 'opacity-40 cursor-not-allowed'
          }`}>
          <ChevronRight />
        </button>
      </div>

      {/* Slider */}
      <div
        ref={sliderRef}
        className={`slider flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide !pb-8 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ userSelect: isDragging ? 'none' : 'auto' }}>
        {REVIEWS.map((el, i) => (
          <div key={i} className='snap-start min-w-[85%] xl:min-w-[48%]'>
            <Card {...el} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Card({ src, rating = 5, name, city, isVerified = true, review }) {
  return (
    <div className='bg-zinc-50 flex shadow-2xl select-none min-h-75'>
      <div className='hidden md:flex flex-[0_0_300px] relative'>
        <Image
          src={src}
          alt={`${name} product review`}
          width={300}
          height={450}
          draggable={false}
          className='aspect-2/3 '
        />
      </div>
      <div className='!p-8'>
        <div className='flex !mb-4'>
          {Array.from({ length: rating }, (v, i) => (
            <Star key={i} size={20} fill='true' stroke='0' fillOpacity={0.5} />
          ))}
        </div>
        <div className='!mb-2  '>
          <p className='flex text-lg items-center justify-start'>
            <svg className='w-4' height='3'>
              <line x1='0' y1='1' x2='10' y2='1' stroke='currentColor' strokeWidth='2' />
            </svg>
            {name}, {city}
          </p>
          {isVerified && (
            <p className='text-zinc-500 text-sm flex items-center gap-1  capitalize'>
              <Check size={16} />
              verified buyer
            </p>
          )}
        </div>
        <p className='text-zinc-600 border-t border-zinc-300 !pt-4 leading-snug'>{review}</p>
      </div>
    </div>
  );
}
