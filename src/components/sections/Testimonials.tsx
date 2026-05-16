'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'SPANDAN conducted an incredible AI awareness session at our school. The students were completely engaged, and many of them expressed interest in learning more about technology afterward.',
    name: 'Mrs. Priya Sharma',
    role: 'Principal',
    org: 'Government Higher Secondary School, Pune',
  },
  {
    quote: 'Their CPR workshop was professionally organized and truly life-saving knowledge for our students. The volunteers were well-trained and passionate about what they do.',
    name: 'Dr. Rahul Mehta',
    role: 'Director',
    org: 'Community Health Foundation',
  },
  {
    quote: 'Working with SPANDAN on our rural immersion program was transformative. Their dedication to community service is unmatched among youth organizations I have partnered with.',
    name: 'Anita Deshmukh',
    role: 'Program Head',
    org: 'Rural Development NGO',
  },
  {
    quote: 'The career guidance session opened my eyes to so many possibilities. I never knew about these career paths before. SPANDAN truly cares about our future.',
    name: 'Riya Patel',
    role: 'Student, Class 12',
    org: 'ZP School, Maval',
  },
  {
    quote: 'Their cleanliness drive transformed our village. The before-and-after difference was remarkable. More importantly, it inspired our community members to maintain cleanliness.',
    name: 'Sarpanch Ramesh Jadhav',
    role: 'Village Head',
    org: 'Gram Panchayat, Mulshi',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden bg-gray-50 dark:bg-gray-950/50">
      <div className="absolute top-0 right-0 w-64 h-64 bg-golden-yellow/5 rounded-full blur-[100px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-golden-yellow/10 text-golden-yellow mb-4">
              Testimonials
            </span>
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">
              Voices of <span className="gradient-text">Impact</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="relative">
          {/* Quote icon */}
          <Quote size={48} className="absolute -top-6 left-4 text-deep-red/10 dark:text-deep-red/20" />

          <div className="relative min-h-[280px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="w-full"
              >
                <div className="glass-card rounded-3xl p-8 md:p-12 text-center">
                  <p className="text-lg md:text-xl text-text-primary-light dark:text-text-primary-dark leading-relaxed mb-8 italic font-light">
                    &ldquo;{testimonials[current].quote}&rdquo;
                  </p>
                  <div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-deep-red to-warm-orange
                      flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                      {testimonials[current].name[0]}
                    </div>
                    <h4 className="font-poppins font-semibold text-text-primary-light dark:text-text-primary-dark">
                      {testimonials[current].name}
                    </h4>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      {testimonials[current].role}
                    </p>
                    <p className="text-xs text-teal font-medium mt-1">
                      {testimonials[current].org}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev}
              className="w-10 h-10 rounded-full bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10
                flex items-center justify-center hover:bg-deep-red hover:text-white hover:border-deep-red
                transition-all duration-300" aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-deep-red w-8' : 'bg-gray-300 dark:bg-white/20'
                  }`} aria-label={`Go to testimonial ${i + 1}`} />
              ))}
            </div>
            <button onClick={next}
              className="w-10 h-10 rounded-full bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10
                flex items-center justify-center hover:bg-deep-red hover:text-white hover:border-deep-red
                transition-all duration-300" aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
