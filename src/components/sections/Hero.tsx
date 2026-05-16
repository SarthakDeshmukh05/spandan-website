'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Users, Handshake, Calendar } from 'lucide-react';
import Image from 'next/image';

const heroImages = [
  '/images/hero-workshop.png',
  '/images/activity-cleanliness.png',
  '/images/activity-stem.png',
  '/images/activity-artcraft.png',
];

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image grid with overlay */}
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
        {heroImages.map((img, i) => (
          <motion.div
            key={img}
            className="relative overflow-hidden"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: i * 0.2 }}
          >
            <Image
              src={img}
              alt=""
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        ))}
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80 z-10" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-deep-red/20 rounded-full blur-[100px] z-10" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-teal/15 rounded-full blur-[100px] z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-warm-orange/10 rounded-full blur-[120px] z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center">
        {/* Logo reveal */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, filter: 'blur(20px)' }}
          animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8"
        >
          <div className="relative w-28 h-28 md:w-36 md:h-36 mx-auto mb-6">
            <Image
              src="/images/logo.png"
              alt="SPANDAN Logo"
              fill
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-poppins text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
        >
          <span className="inline-block">SPA</span>
          <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-warm-orange to-golden-yellow">
            NDA
          </span>
          <span className="inline-block">N</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-montserrat text-xl md:text-2xl lg:text-3xl text-white/90 mb-4 font-light"
        >
          Empowering Communities Through Action
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-white/60 text-base md:text-lg max-w-2xl mx-auto mb-12 font-inter"
        >
          A youth-led social impact initiative transforming lives through education, technology, healthcare, and humanitarian outreach.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollToSection('#request')}
            className="group relative px-8 py-4 rounded-2xl font-semibold text-white
              bg-gradient-to-r from-deep-red to-warm-orange
              hover:from-deep-red-dark hover:to-warm-orange-dark
              shadow-xl shadow-deep-red/30 hover:shadow-deep-red/50
              transition-all duration-300 transform hover:scale-[1.03]
              flex items-center gap-3 text-base"
          >
            <Calendar size={20} />
            Request a Session
            <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          <button
            onClick={() => scrollToSection('#collaborate')}
            className="group px-8 py-4 rounded-2xl font-semibold text-white
              border-2 border-white/30 hover:border-white/60
              bg-white/5 hover:bg-white/10
              backdrop-blur-sm
              transition-all duration-300 transform hover:scale-[1.03]
              flex items-center gap-3 text-base"
          >
            <Handshake size={20} />
            Collaborate With Us
          </button>
          <button
            onClick={() => scrollToSection('#volunteer')}
            className="group px-8 py-4 rounded-2xl font-semibold
              text-white/80 hover:text-white
              border border-white/15 hover:border-teal/50
              bg-teal/10 hover:bg-teal/20
              backdrop-blur-sm
              transition-all duration-300 transform hover:scale-[1.03]
              flex items-center gap-3 text-base"
          >
            <Users size={20} />
            Become a Volunteer
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollToSection('#about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/50 hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown size={28} />
        </motion.div>
      </motion.button>
    </section>
  );
}
