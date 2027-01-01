'use client';

import { Dot } from 'lucide-react';
import { useState } from 'react';
import { AccordionItem } from '../ui/accordion/accordion';
import { SectionHeading } from '../ui/headings/section-heading';

const FAQS = [
  {
    title: 'What products do you export?',
    content: (
      <div className='!py-1 !px-3 text-base leading-6 text-zinc-600'>
        <p>We export a wide range of vegan leather products including:</p>
        <ul>
          <li className='flex'>
            <Dot />
            Vegan leather fabric rolls (PU, plant-based, recycled)
          </li>
          <li className='flex'>
            <Dot />
            Handbags, wallets, belts, and accessories
          </li>
          <li className='flex'>
            <Dot />
            Footwear uppers
          </li>
          <li className='flex'>
            <Dot />
            Upholstery and home décor items We also offer OEM and private label services for
            international brands.
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: 'What materials do you use for vegan leather?',
    content: (
      <div className='!py-1 !px-3 text-base leading-6 text-zinc-600'>
        <p>We offer:</p>
        <ul>
          <li className='flex'>
            <Dot />
            PU-based vegan leather
          </li>
          <li className='flex'>
            <Dot />
            Bio-based leathers like cactus, cork, and pineapple fiber
          </li>
          <li className='flex'>
            <Dot />
            Recycled synthetic leather
          </li>
        </ul>
        <p>
          All materials are cruelty-free, eco-conscious, and compliant with international standards
          like REACH and CPSIA.
        </p>
      </div>
    ),
  },
  {
    title: 'Can I request custom designs or branding?',
    content: (
      <div className='!py-1 !px-3 text-base leading-6 text-zinc-600'>
        <p>
          Absolutely! We offer customized designs, colors, textures, and private label branding to
          match your brand’s identity. Share your requirements and our team will work closely with
          you.
        </p>
      </div>
    ),
  },
  {
    title: 'Is your vegan leather biodegradable?',
    content: (
      <div className='!py-1 !px-3 text-base leading-6 text-zinc-600'>
        <p>
          Some of our plant-based and hybrid materials are partially biodegradable, such as cork,
          cactus, or pineapple leather. While PU-based leather is not fully biodegradable, we do
          offer recycled and lower-impact options for brands focused on sustainability.
        </p>
      </div>
    ),
  },
  {
    title: 'What quality checks do you perform?',
    content: (
      <div className='!py-1 !px-3 text-base leading-6 text-zinc-600'>
        <p>All products go through a multi-step quality control process including: </p>
        <ul>
          <li className='flex'>
            <Dot />
            Material durability tests
          </li>
          <li className='flex'>
            <Dot />
            Color fastness checks
          </li>
          <li className='flex'>
            <Dot />
            Stitching and finishing inspection
          </li>
          <li className='flex'>
            <Dot />
            Final pre-shipment QC as per export standards
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: 'How durable is leather?',
    content: (
      <div className='!py-1 !px-3 text-base leading-6 text-zinc-600'>
        <p>
          It is 100 percent natural, durable, and of uncompromising quality. It has been extensively
          tested to ensure that it meets the durability of animal leather and other synthetic
          materials. EORI™ is highly resistant to wear and tear, water, and other environmental
          factors, making it a reliable and long-lasting choice for a wide range of applications.
        </p>
      </div>
    ),
  },
];

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null);

  const handleAccordionToggle = (idx) => {
    const updatedIndex = idx === openIdx ? null : idx;
    setOpenIdx(updatedIndex);
  };
  return (
    <section className='max-w-7xl !px-3 !mx-auto !mb-8 '>
      <SectionHeading>Frequently Asked Questions</SectionHeading>

      {FAQS.map((el, i) => (
        <AccordionItem
          key={i}
          title={el.title}
          content={el.content}
          open={openIdx === i}
          toggle={() => handleAccordionToggle(i)}
        />
      ))}
    </section>
  );
}
