'use client';

import { motion } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import { Heart, ArrowRight, Sparkles } from 'lucide-react';

export default function Volunteer() {
  return (
    <section id="volunteer" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-red via-deep-red-dark to-gray-950" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-warm-orange/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal/10 rounded-full blur-[100px]" />
      
      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/10 rounded-full"
          style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <SectionReveal>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full
              bg-white/10 backdrop-blur-sm border border-white/20 mb-8"
          >
            <Heart size={36} className="text-white" fill="rgba(255,255,255,0.3)" />
          </motion.div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h2 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Be the Change.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-golden-yellow to-warm-orange">
              Join SPANDAN.
            </span>
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Every great movement starts with individuals who dare to care. Join 100+ passionate volunteers who are actively transforming communities across India.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.3}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/919999999999?text=Hi!%20I%20want%20to%20volunteer%20with%20SPANDAN"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 rounded-2xl font-semibold text-deep-red
                bg-white hover:bg-gray-100
                shadow-xl shadow-black/20
                transition-all duration-300 transform hover:scale-[1.03]
                flex items-center gap-3 text-base"
            >
              <Sparkles size={20} />
              Become a Volunteer
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </SectionReveal>

        {/* Stats row */}
        <SectionReveal delay={0.4}>
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { num: '100+', label: 'Volunteers' },
              { num: '20+', label: 'Activities' },
              { num: '1000+', label: 'Lives Touched' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white font-poppins">{stat.num}</div>
                <div className="text-white/50 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
