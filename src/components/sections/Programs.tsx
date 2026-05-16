'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import { Cpu, Palette, Target, Printer, Stethoscope, Wrench, Mountain, Trash2, Vote, UserCheck, Leaf, ShieldAlert, HeartHandshake } from 'lucide-react';

const categories = ['All', 'Education', 'Environment', 'Healthcare', 'Social'];

const programs = [
  { title: 'AI in Schools Sessions', description: 'Introducing rural students to artificial intelligence through interactive demos and hands-on activities.', icon: <Cpu size={28} />, stat: '500+ students', category: 'Education', color: 'deep-red' },
  { title: 'Art & Craft for Children', description: 'Creative expression workshops for orphanage children, nurturing imagination and confidence.', icon: <Palette size={28} />, stat: '200+ children', category: 'Social', color: 'warm-orange' },
  { title: 'Career Guidance', description: 'Helping students discover pathways through mentoring, aptitude sessions, and expert talks.', icon: <Target size={28} />, stat: '8 schools', category: 'Education', color: 'teal' },
  { title: '3D Printing Workshop', description: 'Hands-on exposure to additive manufacturing technology for rural and underserved schools.', icon: <Printer size={28} />, stat: '150+ students', category: 'Education', color: 'golden-yellow' },
  { title: 'CPR Workshop', description: 'Life-saving CPR training sessions conducted across colleges and community centers.', icon: <Stethoscope size={28} />, stat: '300+ trained', category: 'Healthcare', color: 'deep-red' },
  { title: 'Mechatronics Workshop', description: 'Introducing students to robotics, sensors, and automation through project-based learning.', icon: <Wrench size={28} />, stat: '120+ students', category: 'Education', color: 'teal' },
  { title: 'Rural Immersion Program', description: 'Multi-day immersive programs in rural areas combining education, healthcare, and community building.', icon: <Mountain size={28} />, stat: '5 villages', category: 'Social', color: 'warm-orange' },
  { title: 'Cleanliness Drives', description: 'Community-wide cleanliness campaigns transforming public spaces and spreading hygiene awareness.', icon: <Trash2 size={28} />, stat: '10+ drives', category: 'Environment', color: 'teal' },
  { title: 'Voter Awareness Drive', description: 'Educating first-time voters about democratic responsibilities and the electoral process.', icon: <Vote size={28} />, stat: '400+ reached', category: 'Social', color: 'deep-red' },
  { title: 'Election Volunteering', description: 'Supporting election commissions by providing trained student volunteers for smooth polling.', icon: <UserCheck size={28} />, stat: '3 elections', category: 'Social', color: 'golden-yellow' },
  { title: 'Seedball & Bird Feeder', description: 'Environmental workshops teaching sustainable practices through seedball making and bird feeder crafting.', icon: <Leaf size={28} />, stat: '1000+ seedballs', category: 'Environment', color: 'teal' },
  { title: 'Disaster Readiness', description: 'Preparing communities for natural disasters with safety drills and emergency response training.', icon: <ShieldAlert size={28} />, stat: '6 sessions', category: 'Healthcare', color: 'warm-orange' },
  { title: 'Old Age Home Visits', description: 'Regular visits to elderly care homes bringing joy, companionship, and essential supplies.', icon: <HeartHandshake size={28} />, stat: '4 homes', category: 'Social', color: 'deep-red' },
];

const colorMap: Record<string, string> = {
  'deep-red': 'from-deep-red/20 to-deep-red/5 border-deep-red/20 hover:border-deep-red/40',
  'warm-orange': 'from-warm-orange/20 to-warm-orange/5 border-warm-orange/20 hover:border-warm-orange/40',
  'golden-yellow': 'from-golden-yellow/20 to-golden-yellow/5 border-golden-yellow/20 hover:border-golden-yellow/40',
  'teal': 'from-teal/20 to-teal/5 border-teal/20 hover:border-teal/40',
};

const iconColorMap: Record<string, string> = {
  'deep-red': 'text-deep-red',
  'warm-orange': 'text-warm-orange',
  'golden-yellow': 'text-golden-yellow',
  'teal': 'text-teal',
};

export default function Programs() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? programs : programs.filter((p) => p.category === active);

  return (
    <section id="programs" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-warm-orange/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-teal/10 text-teal dark:bg-teal/20 dark:text-teal-light mb-4">What We Do</span>
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">
              Our <span className="gradient-text">Programs</span> & Activities
            </h2>
          </div>
        </SectionReveal>

        {/* Filter tabs */}
        <SectionReveal delay={0.15}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActive(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  active === cat
                    ? 'bg-deep-red text-white shadow-lg shadow-deep-red/20'
                    : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </SectionReveal>

        {/* Cards grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((program) => (
              <motion.div
                key={program.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`group relative p-6 rounded-2xl border bg-gradient-to-br ${colorMap[program.color]}
                  backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default`}
              >
                <div className={`mb-4 ${iconColorMap[program.color]} group-hover:scale-110 transition-transform duration-300`}>
                  {program.icon}
                </div>
                <h3 className="font-poppins font-semibold text-base mb-2 text-text-primary-light dark:text-text-primary-dark">
                  {program.title}
                </h3>
                <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm leading-relaxed mb-4">
                  {program.description}
                </p>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${iconColorMap[program.color]} bg-white/50 dark:bg-white/10`}>
                  {program.stat}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
