'use client';

import SectionReveal from '@/components/ui/SectionReveal';
import { Target, Eye, Heart, Lightbulb, BookOpen, Cpu, Trees, Stethoscope, Users, Megaphone } from 'lucide-react';

const activities = [
  { icon: <Cpu size={16} />, label: 'AI Awareness Sessions' },
  { icon: <Target size={16} />, label: 'Career Guidance' },
  { icon: <BookOpen size={16} />, label: 'Rural STEM Education' },
  { icon: <Stethoscope size={16} />, label: 'CPR Workshops' },
  { icon: <Lightbulb size={16} />, label: 'Mechatronics Workshops' },
  { icon: <Trees size={16} />, label: 'Environmental Drives' },
  { icon: <Megaphone size={16} />, label: 'Social Awareness' },
  { icon: <Users size={16} />, label: 'Community Outreach' },
];

const valueCards = [
  {
    icon: <Target size={32} className="text-deep-red" />,
    title: 'Our Mission',
    description:
      'To bridge the gap between privileged knowledge and underserved communities by delivering hands-on education, healthcare awareness, and environmental stewardship through passionate youth-led action.',
    gradient: 'from-deep-red/10 to-warm-orange/5',
  },
  {
    icon: <Eye size={32} className="text-teal" />,
    title: 'Our Vision',
    description:
      'A future where every child, regardless of geography or circumstance, has access to quality education, technology exposure, and a voice that matters — empowered by a generation of compassionate changemakers.',
    gradient: 'from-teal/10 to-teal-light/5',
  },
  {
    icon: <Heart size={32} className="text-warm-orange" />,
    title: 'Core Values',
    description:
      'Empathy, integrity, and relentless action. We believe in leading by example — showing up, staying consistent, and creating measurable impact with every initiative we undertake.',
    gradient: 'from-warm-orange/10 to-golden-yellow/5',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-deep-red/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium
              bg-deep-red/10 text-deep-red dark:bg-deep-red/20 dark:text-deep-red-light
              mb-4">
              Who We Are
            </span>
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">
              More Than a Club.{' '}
              <span className="gradient-text">A Movement.</span>
            </h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-lg max-w-3xl mx-auto leading-relaxed">
              SPANDAN is a youth-led social impact initiative that goes beyond campus walls. We conduct meaningful, hands-on activities across schools, NGOs, rural areas, and communities — creating real change through direct action.
            </p>
          </div>
        </SectionReveal>

        {/* Activity chips */}
        <SectionReveal delay={0.2}>
          <div className="flex flex-wrap justify-center gap-3 mb-20">
            {activities.map((activity, i) => (
              <div
                key={activity.label}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full
                  bg-white dark:bg-surface-dark
                  border border-gray-200/80 dark:border-white/10
                  shadow-sm hover:shadow-md
                  hover:border-deep-red/30 dark:hover:border-deep-red/30
                  transition-all duration-300 cursor-default
                  text-sm font-medium text-text-primary-light dark:text-text-primary-dark"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className="text-teal">{activity.icon}</span>
                {activity.label}
              </div>
            ))}
          </div>
        </SectionReveal>

        {/* Mission / Vision / Values Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {valueCards.map((card, i) => (
            <SectionReveal key={card.title} delay={0.1 * i} direction={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}>
              <div
                className={`group relative p-8 rounded-3xl glass-card
                  hover:shadow-xl hover:-translate-y-1 transition-all duration-500
                  bg-gradient-to-br ${card.gradient} overflow-hidden h-full`}
              >
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/30 dark:from-white/5 to-transparent rounded-bl-[60px]" />

                <div className="relative z-10">
                  <div className="mb-5 transform group-hover:scale-110 transition-transform duration-300">
                    {card.icon}
                  </div>
                  <h3 className="font-poppins text-xl font-bold mb-3 text-text-primary-light dark:text-text-primary-dark">
                    {card.title}
                  </h3>
                  <p className="text-text-secondary-light dark:text-text-secondary-dark leading-relaxed text-sm">
                    {card.description}
                  </p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
