'use client';

import SectionReveal from '@/components/ui/SectionReveal';
import { Shield, Users, BarChart3, Globe, Settings } from 'lucide-react';

const reasons = [
  { icon: <Shield size={32} />, title: 'Professional & Reliable', description: 'Structured planning, formal communication, and documented outcomes for every engagement.', color: 'deep-red' },
  { icon: <Users size={32} />, title: 'Trained Volunteers', description: 'Our volunteers undergo orientation and training before every initiative for quality delivery.', color: 'teal' },
  { icon: <BarChart3 size={32} />, title: 'Measurable Impact', description: 'We track outcomes with data — attendance, feedback, and before/after metrics for transparency.', color: 'warm-orange' },
  { icon: <Globe size={32} />, title: 'Wide Social Reach', description: 'From urban colleges to remote villages, our network spans diverse communities and demographics.', color: 'golden-yellow' },
  { icon: <Settings size={32} />, title: 'Customizable Workshops', description: 'Tailored sessions designed around your audience, goals, and resource constraints.', color: 'teal' },
];

const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
  'deep-red': { bg: 'bg-deep-red/10 dark:bg-deep-red/20', text: 'text-deep-red', border: 'border-deep-red/20' },
  'teal': { bg: 'bg-teal/10 dark:bg-teal/20', text: 'text-teal', border: 'border-teal/20' },
  'warm-orange': { bg: 'bg-warm-orange/10 dark:bg-warm-orange/20', text: 'text-warm-orange', border: 'border-warm-orange/20' },
  'golden-yellow': { bg: 'bg-golden-yellow/10 dark:bg-golden-yellow/20', text: 'text-golden-yellow', border: 'border-golden-yellow/20' },
};

export default function WhyCollaborate() {
  return (
    <section id="collaborate" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-teal/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-teal/10 text-teal dark:bg-teal/20 dark:text-teal-light mb-4">
              Partner With Us
            </span>
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">
              Why <span className="gradient-text-teal">Collaborate</span> With SPANDAN?
            </h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-lg max-w-3xl mx-auto">
              Whether you&apos;re an NGO, school, college, or government body — partnering with us means access to a dedicated, youth-driven force committed to creating lasting community impact.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => {
            const c = colorClasses[reason.color];
            return (
              <SectionReveal key={reason.title} delay={i * 0.1}>
                <div className={`group p-8 rounded-3xl border ${c.border} bg-white dark:bg-surface-dark
                  hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full`}>
                  <div className={`w-14 h-14 rounded-2xl ${c.bg} flex items-center justify-center mb-5 ${c.text}
                    group-hover:scale-110 transition-transform duration-300`}>
                    {reason.icon}
                  </div>
                  <h3 className="font-poppins text-lg font-bold mb-3 text-text-primary-light dark:text-text-primary-dark">
                    {reason.title}
                  </h3>
                  <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </SectionReveal>
            );
          })}
        </div>

        {/* Trust section */}
        <SectionReveal delay={0.4}>
          <div className="mt-16 text-center">
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mb-6 font-medium uppercase tracking-wider">
              Trusted by organizations across India
            </p>
            <div className="flex flex-wrap justify-center gap-8 opacity-40">
              {['Schools', 'NGOs', 'Colleges', 'Government Bodies', 'Communities'].map((org) => (
                <span key={org} className="font-poppins font-bold text-xl text-text-primary-light dark:text-text-primary-dark">
                  {org}
                </span>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
