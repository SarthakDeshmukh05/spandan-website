'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import SectionReveal from '@/components/ui/SectionReveal';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryItems = [
  { src: '/images/hero-workshop.png', alt: 'Workshop with rural school children', category: 'Education' },
  { src: '/images/activity-cleanliness.png', alt: 'Community cleanliness drive', category: 'Environment' },
  { src: '/images/activity-stem.png', alt: 'STEM education workshop', category: 'Education' },
  { src: '/images/activity-oldage.png', alt: 'Old age home visit', category: 'Social' },
  { src: '/images/activity-cpr.png', alt: 'CPR training workshop', category: 'Healthcare' },
  { src: '/images/activity-artcraft.png', alt: 'Art & craft with children', category: 'Social' },
];

const categories = ['All', 'Education', 'Environment', 'Healthcare', 'Social'];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? galleryItems : galleryItems.filter((i) => i.category === filter);

  const handlePrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? filtered.length - 1 : selectedIndex - 1);
    }
  };

  const handleNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === filtered.length - 1 ? 0 : selectedIndex + 1);
    }
  };

  return (
    <section id="gallery" className="relative py-24 md:py-32 overflow-hidden bg-gray-50 dark:bg-gray-950/50">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-warm-orange/10 text-warm-orange dark:bg-warm-orange/20 mb-4">
              Moments of Impact
            </span>
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">
              Our <span className="gradient-text">Gallery</span>
            </h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-lg max-w-2xl mx-auto">
              Every photo captures a moment of transformation. Replace these with your real activity photos!
            </p>
          </div>
        </SectionReveal>

        {/* Filter */}
        <SectionReveal delay={0.15}>
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? 'bg-warm-orange text-white shadow-lg shadow-warm-orange/20'
                    : 'bg-white dark:bg-white/5 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10'
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </SectionReveal>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((item, i) => (
            <SectionReveal key={item.src + filter} delay={i * 0.08}>
              <motion.div
                layoutId={`gallery-${item.src}`}
                className="break-inside-avoid relative rounded-2xl overflow-hidden cursor-pointer group"
                onClick={() => setSelectedIndex(i)}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`relative ${i % 3 === 0 ? 'aspect-[4/5]' : i % 3 === 1 ? 'aspect-square' : 'aspect-[4/3]'}`}>
                  <Image src={item.src} alt={item.alt} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-sm font-medium">{item.alt}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-white/20 text-white text-xs">{item.category}</span>
                  </div>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <button onClick={() => setSelectedIndex(null)} className="absolute top-6 right-6 text-white/70 hover:text-white z-10" aria-label="Close">
              <X size={32} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); handlePrev(); }} className="absolute left-4 text-white/70 hover:text-white z-10" aria-label="Previous">
              <ChevronLeft size={40} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); handleNext(); }} className="absolute right-4 text-white/70 hover:text-white z-10" aria-label="Next">
              <ChevronRight size={40} />
            </button>
            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-full max-w-4xl max-h-[80vh] aspect-[4/3] rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={filtered[selectedIndex].src} alt={filtered[selectedIndex].alt} fill className="object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
