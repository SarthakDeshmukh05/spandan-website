'use client';

import SectionReveal from '@/components/ui/SectionReveal';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Cpu, Palette, Stethoscope, Trees, Mountain, Vote, Leaf, HeartHandshake } from 'lucide-react';

const events = [
  { date: 'Jan 2024', title: 'AI Awareness Sessions Launched', description: 'First batch of AI workshops conducted across 3 rural schools in Pune district.', icon: <Cpu size={20} />, color: 'bg-deep-red' },
  { date: 'Mar 2024', title: 'Cleanliness Drive — Mulshi', description: 'Large-scale cleanliness campaign with 50+ volunteers transforming village public spaces.', icon: <Trees size={20} />, color: 'bg-teal' },
  { date: 'May 2024', title: 'CPR Training Program', description: 'Life-saving CPR workshops conducted for 300+ students across multiple colleges.', icon: <Stethoscope size={20} />, color: 'bg-warm-orange' },
  { date: 'Jul 2024', title: 'Art & Craft at Orphanage', description: 'Creative workshops bringing joy and expression to 200+ children at partner NGOs.', icon: <Palette size={20} />, color: 'bg-golden-yellow' },
  { date: 'Sep 2024', title: 'Rural Immersion Program', description: 'Week-long immersive community development program across 5 villages.', icon: <Mountain size={20} />, color: 'bg-deep-red' },
  { date: 'Nov 2024', title: 'Voter Awareness Campaign', description: 'Educating 400+ first-time voters about democratic rights and processes.', icon: <Vote size={20} />, color: 'bg-teal' },
  { date: 'Jan 2025', title: 'Seedball Workshop', description: 'Environmental conservation through 1000+ seedball creation and distribution.', icon: <Leaf size={20} />, color: 'bg-golden-yellow' },
  { date: 'Mar 2025', title: 'Old Age Home Outreach', description: 'Regular companionship visits and support for elderly communities.', icon: <HeartHandshake size={20} />, color: 'bg-warm-orange' },
];

function TimelineItem({ event, index }: { event: typeof events[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const isEven = index % 2 === 0;

  return (
    <div ref={ref} className={`flex items-center gap-4 md:gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -40 : 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}
      >
        <div className={`inline-block glass-card rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300 max-w-md ${isEven ? 'md:ml-auto' : ''}`}>
          <span className="text-xs font-semibold text-deep-red dark:text-warm-orange uppercase tracking-wider">
            {event.date}
          </span>
          <h4 className="font-poppins font-bold text-base mt-2 mb-2 text-text-primary-light dark:text-text-primary-dark">
            {event.title}
          </h4>
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm leading-relaxed">
            {event.description}
          </p>
        </div>
      </motion.div>

      {/* Center dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.1, type: 'spring' }}
        className={`relative z-10 w-12 h-12 rounded-full ${event.color} flex items-center justify-center text-white shadow-lg shrink-0`}
      >
        {event.icon}
      </motion.div>

      {/* Spacer for opposite side */}
      <div className="flex-1 hidden md:block" />
    </div>
  );
}

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-deep-red/10 text-deep-red dark:bg-deep-red/20 dark:text-deep-red-light mb-4">
              Our Journey
            </span>
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">
              Activity <span className="gradient-text">Timeline</span>
            </h2>
          </div>
        </SectionReveal>

        {/* Timeline line */}
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-deep-red via-warm-orange via-golden-yellow to-teal md:-translate-x-px" />
          
          <div className="space-y-8 md:space-y-12">
            {events.map((event, i) => (
              <TimelineItem key={event.title} event={event} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
