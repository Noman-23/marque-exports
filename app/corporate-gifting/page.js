import { AnimatedHeading } from '@/components/ui/animated-heading';
import { LinkCta } from '@/components/ui/buttons/link-cta';
import { cn } from '@/util/cn';
import { Leaf, Gift, Settings, Truck, Heart, Handshake, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Corporate Gifting | Marque Exports',
  description: 'Sustainable and stylish corporate gifting solutions by Marque Exports.',
};

export default function CorporateGiftingPage() {
  return (
    <main className='w-full'>
      {/* Hero Section */}
      <section className=' bg-zinc-900 !px-4 !py-16 '>
        <div className='max-w-5xl !mx-auto '>
          <h2
            className={cn(
              ' text-5xl sm:text-7xl text-zinc-50 text-center font-shrikhand ',
              '!mb-4'
            )}>
            Make a Lasting Impression
          </h2>

          <p className='text-zinc-200 text-center text-base sm:text-xl  !mb-4 leading-relaxed'>
            Elevate your professional relationships with our sustainable, handcrafted leather gifts.
          </p>

          <div className='flex justify-center !my-8'>
            <LinkCta href={'/contact-us'}>Start Gifting</LinkCta>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className='!my-12 !px-4 md:!px-8 bg-zinc-50'>
        <div className=' !mx-auto max-w-6xl text-center space-y-8'>
          <h2 className='text-3xl md:text-5xl  font-bold text-zinc-800'>More Than Just a Gift</h2>
          <p className='text-base md:text-lg text-zinc-600 leading-relaxed text-justify '>
            Corporate gifting is an opportunity to strengthen bonds, express gratitude, and reflect
            your company&apos;s values. At Marque Exports, we combine sustainable craftsmanship with
            modern design to create gifts that tell a story. Whether for employees, clients, or
            partners, our products stand for quality, care, and consciousness.
          </p>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className=' !px-4 !py-8  bg-zinc-950'>
        <div className=' !mx-auto max-w-7xl'>
          <h2 className='text-center  text-3xl md:text-5xl  font-bold text-zinc-100 !mb-4'>
            Why Choose Marque Exports?
          </h2>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 lg:gap-4'>
            <FeatureCard
              icon={<Leaf className='w-10 h-10 text-brand-500' />}
              title='Sustainable Choices'
              description='Eco-friendly materials like cactus and apple leather that make a statement without harming the planet.'
            />
            <FeatureCard
              icon={<Settings className='w-10 h-10 text-brand-500' />}
              title='Fully Customizable'
              description='Add your logo, choose your colors, and personalize every detail to align with your brand identity.'
            />
            <FeatureCard
              icon={<Gift className='w-10 h-10 text-brand-500' />}
              title='Diverse Range'
              description='From sleek tech accessories to elegant travel gear, find the perfect item for every occasion.'
            />
            <FeatureCard
              icon={<Heart className='w-10 h-10 text-brand-500' />}
              title='Quality Assurance'
              description='Meticulously handcrafted products designed to last, ensuring your gift is cherished for years.'
            />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className='!py-12 !px-4 md:px-8 bg-zinc-50'>
        <div className=' !mx-auto max-w-6xl'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <BenefitItem
              icon={<Handshake className='w-12 h-12 text-brand-500' />}
              title='Strengthen Relationships'
              description='Show your clients and partners they are valued with thoughtful, high-quality gestures.'
            />
            <BenefitItem
              icon={<TrendingUp className='w-12 h-12 text-brand-500' />}
              title='Enhance Brand Visibility'
              description='Keep your brand top-of-mind with premium products that are used and appreciated daily.'
            />
            <BenefitItem
              icon={<Heart className='w-12 h-12 text-brand-500' />}
              title='Boost Employee Morale'
              description='Celebrate milestones and achievements with gifts that make your team feel truly special.'
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className='!mb-8 !px-2  bg-zinc-50'>
        <div className='!mx-auto max-w-6xl'>
          <div className='text-center !mb-8'>
            <h2 className='text-3xl md:text-5xl  font-bold text-zinc-800 '>How It Works</h2>
            <p className='text-zinc-600 max-w-2xl !mx-auto'>
              A seamless process from concept to delivery.
            </p>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative !mb-4'>
            {/* Connector Line (Desktop) */}
            {/* <div className='hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-zinc-200 -z-10' /> */}

            <ProcessStep
              number='01'
              title='Consultation'
              description='We discuss your needs, budget, and timeline.'
            />
            <ProcessStep
              number='02'
              title='Selection'
              description='Choose from our curated sustainable collection.'
            />
            <ProcessStep
              number='03'
              title='Customization'
              description='Personalize with your branding and preferences.'
            />
            <ProcessStep
              number='04'
              title='Production'
              description='Our artisans craft your order with care.'
            />
            <ProcessStep
              number='05'
              title='Delivery'
              description='Timely delivery to your specified location.'
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='!py-12 !px-4 bg-zinc-900 text-white text-center'>
        <div className='!mx-auto max-w-4xl space-y-8'>
          <h2 className='text-3xl !mb-4 md:text-5xl  font-bold'>Join Us in Making a Difference</h2>
          <p className='text-base md:text-xl text-zinc-300  max-w-2xl !mx-auto'>
            Choose gifts that matter. Sustainable, stylish, and impactful. Let&apos;s create
            something memorable together.
          </p>
          <div className='flex flex-col sm:flex-row gap-6 justify-center items-center !pt-8'>
            <LinkCta href={'/contact-us'}>Contact Us</LinkCta>

            <a
              target='_blank'
              href="https://wa.me/917841815825?text=Hi%2C%20I'm%20interested%20in%20corporate%20gifting%20solutions."
              className='border border-white hover:border-zinc-400  text-zinc-50 !px-6 !py-2 text-base font-semibold transition-all'>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className='!py-8 !px-4 bg-zinc-800 border border-zinc-700 hover:border-brand-500/30 hover:shadow-2xs shadow-zinc-600 transition-all duration-300 group text-center '>
      <div className='bg-black w-20 h-20 !mx-auto !mb-4 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300'>
        {icon}
      </div>
      <h3 className='text-xl  font-bold text-zinc-100 !mb-2'>{title}</h3>
      <p className='text-zinc-300 leading-relaxed  text-sm'>{description}</p>
    </div>
  );
}

function BenefitItem({ icon, title, description }) {
  return (
    <div className='flex flex-col items-center text-center space-y-4 bg-zinc-200/50 !py-4 !px-8'>
      <div className='!p-4 bg-white rounded-full shadow-sm mb-2'>{icon}</div>
      <h3 className='text-2xl  font-bold text-zinc-800'>{title}</h3>
      <p className='text-zinc-600 '>{description}</p>
    </div>
  );
}

function ProcessStep({ number, title, description }) {
  return (
    <div className='flex flex-col items-center text-center group'>
      <div className='w-24 h-24 bg-white border-4 border-zinc-100 group-hover:border-brand-500 rounded-full flex items-center justify-center text-3xl font-shrikhand text-brand-500 transition-colors duration-300 mb-6 z-10 relative'>
        {number}
      </div>
      <h4 className='text-xl font-bold  text-zinc-800 mb-2'>{title}</h4>
      <p className='text-sm text-zinc-600 '>{description}</p>
    </div>
  );
}
