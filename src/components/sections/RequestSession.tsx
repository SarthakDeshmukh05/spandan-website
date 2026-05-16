'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import { Send, CheckCircle, Building2, User, Mail, Phone, Calendar, MapPin, Users, BookOpen } from 'lucide-react';

const sessionTypes = [
  'AI Awareness Session',
  'Career Guidance Workshop',
  'CPR / First Aid Training',
  '3D Printing Workshop',
  'Mechatronics Workshop',
  'Environmental Drive',
  'Social Awareness Activity',
  'Custom Workshop',
];

export default function RequestSession() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    organization: '', contact: '', email: '', phone: '',
    sessionType: '', participants: '', date: '', location: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass = `w-full px-4 py-3.5 pl-12 rounded-xl border border-gray-200 dark:border-white/10
    bg-white dark:bg-white/5 text-text-primary-light dark:text-text-primary-dark
    placeholder:text-gray-400 dark:placeholder:text-gray-500
    focus:border-deep-red dark:focus:border-warm-orange focus:ring-2 focus:ring-deep-red/20 dark:focus:ring-warm-orange/20
    transition-all duration-300 text-sm outline-none`;

  return (
    <section id="request" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-red/5 via-transparent to-teal/5 dark:from-deep-red/10 dark:to-teal/10" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-warm-orange/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-teal/10 rounded-full blur-[80px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-deep-red/10 text-deep-red dark:bg-deep-red/20 dark:text-deep-red-light mb-4">
              Get Started
            </span>
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">
              Request a <span className="gradient-text">Session</span>
            </h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-lg max-w-2xl mx-auto">
              Bring impactful workshops and activities to your organization. Fill in the details and our team will get back to you within 24 hours.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="relative glass-card rounded-3xl p-8 md:p-12 shadow-2xl">
            {/* Decorative corner accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-deep-red/10 to-transparent rounded-bl-[80px] rounded-tr-3xl" />

            {submitted ? (
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center py-16 text-center">
                <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                  <CheckCircle size={48} className="text-green-500" />
                </div>
                <h3 className="font-poppins text-2xl font-bold mb-3 text-text-primary-light dark:text-text-primary-dark">
                  Request Submitted!
                </h3>
                <p className="text-text-secondary-light dark:text-text-secondary-dark">
                  We&apos;ll get back to you within 24 hours. Thank you for choosing SPANDAN!
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <Building2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" name="organization" placeholder="Organization Name" required
                      value={formData.organization} onChange={handleChange} className={inputClass} />
                  </div>
                  <div className="relative">
                    <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" name="contact" placeholder="Contact Person" required
                      value={formData.contact} onChange={handleChange} className={inputClass} />
                  </div>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="email" name="email" placeholder="Email Address" required
                      value={formData.email} onChange={handleChange} className={inputClass} />
                  </div>
                  <div className="relative">
                    <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="tel" name="phone" placeholder="Phone Number" required
                      value={formData.phone} onChange={handleChange} className={inputClass} />
                  </div>
                  <div className="relative">
                    <BookOpen size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select name="sessionType" required value={formData.sessionType} onChange={handleChange}
                      className={inputClass}>
                      <option value="">Select Session Type</option>
                      {sessionTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="relative">
                    <Users size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="number" name="participants" placeholder="Expected Participants" min="1"
                      value={formData.participants} onChange={handleChange} className={inputClass} />
                  </div>
                  <div className="relative">
                    <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="date" name="date" value={formData.date} onChange={handleChange} className={inputClass} />
                  </div>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" name="location" placeholder="Location / City" required
                      value={formData.location} onChange={handleChange} className={inputClass} />
                  </div>
                </div>

                <button type="submit"
                  className="w-full py-4 rounded-xl font-semibold text-white text-base
                    bg-gradient-to-r from-deep-red to-warm-orange
                    hover:from-deep-red-dark hover:to-warm-orange-dark
                    shadow-xl shadow-deep-red/20 hover:shadow-deep-red/40
                    transition-all duration-300 transform hover:scale-[1.01]
                    flex items-center justify-center gap-3">
                  <Send size={20} />
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
