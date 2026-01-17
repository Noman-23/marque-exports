import { AnimatedHeading } from '@/components/ui/animated-heading';
import { cn } from '@/util/cn';
import { Leaf, Gift, Settings, Truck, Heart, Handshake, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Corporate Gifting | Marque Exports',
  description: 'Sustainable and stylish corporate gifting solutions by Marque Exports.',
};

export default function CorporateGiftingPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] bg-stone-100 flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-stone-200/50 to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <AnimatedHeading className="text-zinc-800 !text-[clamp(2.5rem,6vw,5rem)]">
            Make a Lasting Impression
          </AnimatedHeading>
          <p className="text-xl md:text-2xl text-zinc-600 font-raleway font-medium max-w-2xl mx-auto">
            Elevate your professional relationships with our sustainable, handcrafted leather gifts.
          </p>
          <div className="pt-4">
            <Link
              href="/contact-us"
              className="inline-block bg-brand-500 hover:bg-brand-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start Gifting
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 px-4 md:px-8 bg-zinc-50">
        <div className="container mx-auto max-w-5xl text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-josefin font-bold text-zinc-800">
            More Than Just a Gift
          </h2>
          <p className="text-lg md:text-xl text-zinc-600 leading-relaxed font-raleway">
            Corporate gifting is an opportunity to strengthen bonds, express gratitude, and reflect your company's values. 
            At Marque Exports, we combine sustainable craftsmanship with modern design to create gifts that tell a story. 
            Whether for employees, clients, or partners, our products stand for quality, care, and consciousness.
          </p>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-josefin font-bold text-zinc-800 mb-4">
              Why Choose Marque Exports?
            </h2>
            <div className="w-24 h-1 bg-brand-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<Leaf className="w-10 h-10 text-brand-500" />}
              title="Sustainable Choices"
              description="Eco-friendly materials like cactus and apple leather that make a statement without harming the planet."
            />
            <FeatureCard
              icon={<Settings className="w-10 h-10 text-brand-500" />}
              title="Fully Customizable"
              description="Add your logo, choose your colors, and personalize every detail to align with your brand identity."
            />
            <FeatureCard
              icon={<Gift className="w-10 h-10 text-brand-500" />}
              title="Diverse Range"
              description="From sleek tech accessories to elegant travel gear, find the perfect item for every occasion."
            />
            <FeatureCard
              icon={<Heart className="w-10 h-10 text-brand-500" />}
              title="Quality Assurance"
              description="Meticulously handcrafted products designed to last, ensuring your gift is cherished for years."
            />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 md:px-8 bg-stone-100">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <BenefitItem
              icon={<Handshake className="w-12 h-12 text-zinc-800" />}
              title="Strengthen Relationships"
              description="Show your clients and partners they are valued with thoughtful, high-quality gestures."
            />
            <BenefitItem
              icon={<TrendingUp className="w-12 h-12 text-zinc-800" />}
              title="Enhance Brand Visibility"
              description="Keep your brand top-of-mind with premium products that are used and appreciated daily."
            />
            <BenefitItem
              icon={<Heart className="w-12 h-12 text-zinc-800" />}
              title="Boost Employee Morale"
              description="Celebrate milestones and achievements with gifts that make your team feel truly special."
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 md:px-8 bg-zinc-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-josefin font-bold text-zinc-800 mb-4">
              How It Works
            </h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">
              A seamless process from concept to delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
             {/* Connector Line (Desktop) */}
             <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-zinc-200 -z-10" />
            
            <ProcessStep number="01" title="Consultation" description="We discuss your needs, budget, and timeline." />
            <ProcessStep number="02" title="Selection" description="Choose from our curated sustainable collection." />
            <ProcessStep number="03" title="Customization" description="Personalize with your branding and preferences." />
            <ProcessStep number="04" title="Production" description="Our artisans craft your order with care." />
            <ProcessStep number="05" title="Delivery" description="Timely delivery to your specified location." />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-zinc-900 text-white text-center">
        <div className="container mx-auto max-w-4xl space-y-8">
          <h2 className="text-4xl md:text-6xl font-josefin font-bold">
            Join Us in Making a Difference
          </h2>
          <p className="text-xl text-zinc-300 font-raleway max-w-2xl mx-auto">
            Choose gifts that matter. Sustainable, stylish, and impactful.
            Let's create something memorable together.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Link
              href="/contact-us"
              className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded text-lg font-semibold transition-colors min-w-[200px]"
            >
              Contact Us
            </Link>
            <a
              href="https://wa.me/919910245789" // Replacing with a placeholder if actual not known, keeping format
              className="border border-white hover:bg-white hover:text-zinc-900 text-white px-8 py-4 rounded text-lg font-semibold transition-colors min-w-[200px]"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="p-8 rounded-2xl bg-zinc-50 border border-zinc-100 hover:border-brand-500/30 hover:shadow-lg transition-all duration-300 group text-center space-y-4">
      <div className="bg-white w-20 h-20 mx-auto rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-josefin font-bold text-zinc-800">{title}</h3>
      <p className="text-zinc-600 leading-relaxed font-raleway text-sm">{description}</p>
    </div>
  );
}

function BenefitItem({ icon, title, description }) {
  return (
    <div className="flex flex-col items-center text-center space-y-4">
      <div className="p-4 bg-white rounded-2xl shadow-sm mb-2">
        {icon}
      </div>
      <h3 className="text-2xl font-josefin font-bold text-zinc-800">{title}</h3>
      <p className="text-zinc-600 font-raleway">{description}</p>
    </div>
  );
}

function ProcessStep({ number, title, description }) {
  return (
    <div className="flex flex-col items-center text-center group">
      <div className="w-24 h-24 bg-white border-4 border-zinc-100 group-hover:border-brand-500 rounded-full flex items-center justify-center text-3xl font-shrikhand text-zinc-300 group-hover:text-brand-500 transition-colors duration-300 mb-6 z-10 relative">
        {number}
      </div>
      <h4 className="text-xl font-bold font-josefin text-zinc-800 mb-2">{title}</h4>
      <p className="text-sm text-zinc-600 font-raleway">{description}</p>
    </div>
  );
}
