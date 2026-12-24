/**
 * Why Choose The Cloud Spa Section Component
 * Highlighting local wellness services, comfort and available facilities
 */

import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, Flame, Droplets, Lock, CheckCircle2 } from 'lucide-react';
import { LuxuryBadge } from '../ui/LuxuryBadge';
import { BUSINESS_DETAILS } from '../../constants/business';

export const WhyChooseUsSection: React.FC = () => {
  const pillars = [
    {
      icon: <Award className="w-6 h-6 text-[#C5A059]" />,
      title: 'Professional Wellness Services',
      description:
        'Explore Thai, Balinese and Swedish wellness services. Ask the front desk about the available treatment and therapist for your preferred slot.',
    },
    {
      icon: <Lock className="w-6 h-6 text-[#C5A059]" />,
      title: 'Private Wellness Rooms',
      description:
        'Private wellness rooms and selected facilities are available depending on the service or package you choose.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#C5A059]" />,
      title: 'Clean, Comfortable Setting',
      description:
        'The team prepares the treatment space for appointments. Ask about current hygiene arrangements when you book.',
    },
    {
      icon: <Droplets className="w-6 h-6 text-[#C5A059]" />,
      title: 'Massage & Wellness Options',
      description:
        'Choose from the listed massage and wellness services, with duration and price shown on each service card.',
    },
    {
      icon: <Flame className="w-6 h-6 text-[#C5A059]" />,
      title: 'Steam & Wellness Facilities',
      description:
        'Selected steam and wellness facilities are available subject to the service, package and current availability.',
    },
    {
      icon: <Heart className="w-6 h-6 text-[#C5A059]" />,
      title: 'Couple Wellness Experience',
      description:
        'Ask about current couple packages, room options and facility availability before booking.',
    },
  ];

  return (
    <section className="py-20 bg-[#F4F1EA] text-[#1A1C1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <LuxuryBadge variant="gold" icon={<Sparkles className="w-3.5 h-3.5" />}>
            THE CLOUD SPA BENCHMARK
          </LuxuryBadge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif-heading font-bold text-[#1A1C1A]">
            Why The Cloud Spa is Gomti Nagar’s Preferred Sanctuary
          </h2>
          <p className="text-base text-[#4A4E4B] leading-relaxed">
            Find listed massage and wellness services in Vivek Khand 4, Gomti Nagar. Review the options, prices and timings before contacting the front desk.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-[#FAF9F5] p-8 rounded-2xl border border-[#2C3A33]/10 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-[#2C3A33] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-serif-heading font-semibold text-[#1A1C1A] mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#4A4E4B] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Banner Note */}
        <div className="bg-[#2C3A33] text-[#FAF9F5] p-6 sm:p-8 rounded-2xl border border-[#C5A059]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-7 h-7 text-[#D4AF37] shrink-0 mt-1" />
            <div>
              <h4 className="text-lg font-serif-heading font-semibold text-[#FAF9F5]">
                Professional Booking & Privacy
              </h4>
              <p className="text-sm text-[#D2D6D3] mt-1 max-w-2xl">
                We provide professional wellness services and handle booking enquiries through the website, phone and WhatsApp. Please share your preferences with the front desk.
              </p>
            </div>
          </div>
          <a
            href={`tel:${BUSINESS_DETAILS.phone}`}
            className="shrink-0 px-6 py-3 rounded-xl bg-[#C5A059] text-[#1E2522] font-semibold text-sm hover:bg-[#D4AF37] transition-all shadow-md"
          >
            Inquire via Call: {BUSINESS_DETAILS.formattedPhone}
          </a>
        </div>
      </div>
    </section>
  );
};
