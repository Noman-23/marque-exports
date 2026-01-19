import Image from 'next/image';

export function Whatsapp() {
  return (
    <div className='fixed right-4 bottom-4 !p-2 bg-[#25D366] rounded-full  z-[99]'>
      <a
        target='_blank'
        href="https://wa.me/917841815825?text=Hi%2C%20I'm%20interested%20in%20marque%20exports%20vegan%20leathers.">
        <span className='relative rounded-full'>
          <Image src={'/whatsapp.svg'} alt='whatsapp logo' width={40} height={40} />
        </span>
      </a>
    </div>
  );
}
