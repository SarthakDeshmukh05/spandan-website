'use client';

import SectionReveal from '@/components/ui/SectionReveal';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { GraduationCap, School, Activity, Handshake, Users } from 'lucide-react';

const stats = [
  { target: 1000, suffix: '+', label: 'Students Reached', icon: <GraduationCap size={28} className="text-deep-red" /> },
  { target: 12, suffix: '+', label: 'Rural Schools Covered', icon: <School size={28} className="text-warm-orange" /> },
  { target: 20, suffix: '+', label: 'Social Activities', icon: <Activity size={28} className="text-golden-yellow" /> },
  { target: 8, suffix: '+', label: 'NGO Collaborations', icon: <Handshake size={28} className="text-teal" /> },
  { target: 100, suffix: '+', label: 'Active Volunteers', icon: <Users size={28} className="text-deep-red-light" /> },
];

export default function Impact() {
  return (
    <section id="impact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" />
      <div className="absolute top-0 left-1/3 w-80 h-80 bg-deep-red/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-teal/10 rounded-full blur-[80px]" />
      <div className="absolute inset-0 opacity-5" style={{backgroundImage:'radial-gradient(circle,rgba(255,255,255,0.15) 1px,transparent 1px)',backgroundSize:'30px 30px'}} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-golden-yellow/20 text-golden-yellow mb-4">Our Impact</span>
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-white mb-6">
              Numbers That <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-orange to-golden-yellow">Tell Our Story</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Every number represents a life touched, a community served, or a future brightened.</p>
          </div>
        </SectionReveal>
        <SectionReveal delay={0.3}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} label={stat.label} icon={stat.icon} duration={2500} />
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
