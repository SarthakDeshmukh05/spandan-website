'use client';

import { Heart, Mail, Phone, Camera, ExternalLink } from 'lucide-react';

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
import Image from 'next/image';

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Volunteer', href: '#volunteer' },
];

const contactInfo = [
  { icon: <Mail size={16} />, label: 'spandan@initiative.org', href: 'mailto:spandan@initiative.org' },
  { icon: <Phone size={16} />, label: '+91 99999 99999', href: 'tel:+919999999999' },
];

export default function Footer() {
  const handleClick = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-gray-950 text-white overflow-hidden">
      {/* Gradient top border */}
      <div className="h-1 w-full bg-gradient-to-r from-deep-red via-warm-orange via-golden-yellow to-teal" />

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-deep-red/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <Image src="/images/logo.png" alt="SPANDAN" fill className="object-contain" />
              </div>
              <span className="font-poppins font-bold text-2xl">SPANDAN</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A youth-led social impact initiative empowering communities through education, technology, healthcare, and humanitarian action.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-deep-red/20 hover:text-deep-red
                  flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Camera size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-teal/20 hover:text-teal
                  flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-green-500/20 hover:text-green-400
                  flex items-center justify-center transition-all duration-300"
                aria-label="WhatsApp"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="text-gray-400 hover:text-warm-orange transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6 text-white">Contact</h4>
            <ul className="space-y-4">
              {contactInfo.map((info) => (
                <li key={info.label}>
                  <a
                    href={info.href}
                    className="text-gray-400 hover:text-teal-light transition-colors duration-300 text-sm flex items-center gap-3"
                  >
                    <span className="text-teal">{info.icon}</span>
                    {info.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-poppins font-semibold text-lg mb-6 text-white">Collaborate</h4>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Partner with us to create lasting impact. We work with schools, NGOs, colleges, and government bodies.
            </p>
            <button
              onClick={() => handleClick('#request')}
              className="w-full py-3 px-6 rounded-xl font-semibold text-sm
                bg-gradient-to-r from-deep-red to-warm-orange
                hover:from-deep-red-dark hover:to-warm-orange-dark
                transition-all duration-300 transform hover:scale-[1.02]
                shadow-lg shadow-deep-red/20"
            >
              Request a Session
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} SPANDAN. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-deep-red fill-deep-red" /> for communities that matter
          </p>
        </div>
      </div>
    </footer>
  );
}
