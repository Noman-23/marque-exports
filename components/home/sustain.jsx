import { SectionHeading } from '../ui/headings/section-heading';

export function Sustain() {
  return (
    <section className=' bg-zinc-900 !py-16 !px-4 !mb-8 '>
      <SectionHeading className={'text-zinc-50'}>Sustainability</SectionHeading>
      <div className='flex justify-center gap-8 flex-wrap'>
        <div className='relative h-full w-[320px] max-w-full'>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload='auto'
            className='w-full h-full object-cover'>
            <source src='/home/sustainability/sustain-1.mp4' type='video/mp4' />
          </video>
        </div>
        <div className='relative h-full w-[320px] max-w-full'>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload='auto'
            className='w-full h-full object-cover'>
            <source src='/home/sustainability/sustain-2.mp4' type='video/mp4' />
          </video>
        </div>
      </div>
    </section>
  );
}
