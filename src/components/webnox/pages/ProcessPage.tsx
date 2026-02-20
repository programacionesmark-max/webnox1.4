'use client'

import { motion } from 'framer-motion'
import { Search, Palette, Code, Rocket, Check, ArrowRight } from 'lucide-react'

interface ProcessPageProps {
  onNavigate: (page: string) => void
}

const processSteps = [
  {
    id: 1,
    icon: Search,
    title: 'Discovery & Strategy',
    description: 'We dig deep into your business model. We analyze your competitors and define exactly what "success" looks like for you.',
    deliverables: [
      'Strategic Roadmap PDF',
      'Competitor Analysis Report',
      'KPI Definition & Goal Setting',
      'Technical Requirements Doc'
    ],
    duration: '1-2 weeks'
  },
  {
    id: 2,
    icon: Palette,
    title: 'Design & Prototyping',
    description: 'You see exactly what we\'re building before writing a line of code. We focus on user flow and brand impact.',
    deliverables: [
      'Interactive Figma Prototype',
      'Style Guide & Design System',
      'Copywriting Framework',
      'Asset Creation (Icons/Images)'
    ],
    duration: '2-3 weeks'
  },
  {
    id: 3,
    icon: Code,
    title: 'Development & Implementation',
    description: 'Our engineers build your asset using clean, semantic code. Optimized for speed, SEO, and future scalability.',
    deliverables: [
      'Staging Link (Beta)',
      'Weekly Progress Videos',
      'Quality Control & Mobile Testing',
      'CMS Training for your team'
    ],
    duration: '3-6 weeks'
  },
  {
    id: 4,
    icon: Rocket,
    title: 'Launch & Growth',
    description: 'We launch your project and ensure it performs. We don\'t just hand over keys; we ensure the engine is running perfectly.',
    deliverables: [
      'Live Website + Admin Credentials',
      'Technical SEO Indexing',
      '30-Day Post-Launch Support',
      'Analytics Setup & Handoff'
    ],
    duration: '1 week + 30 days support'
  }
]

const testimonials = [
  {
    quote: 'WEBNOX completely transformed our digital presence. The team not only delivered an exceptional product but became a strategic partner. Our conversion rate doubled in 3 months.',
    author: 'Ana Martínez',
    role: 'CEO, NOMADIC',
    initials: 'AM'
  },
  {
    quote: 'The monthly subscription is a cheat code. Having access to senior design and development talent without the overhead of hiring is invaluable for a startup.',
    author: 'Carlos Rodríguez',
    role: 'Founder, TechStartup',
    initials: 'CR'
  },
  {
    quote: 'Professional, fast, and transparent. They delivered the corporate portal ahead of schedule. The code quality is immaculate.',
    author: 'Laura Gómez',
    role: 'Marketing Director',
    initials: 'LG'
  }
]

export default function ProcessPage({ onNavigate }: ProcessPageProps) {
  return (
    <section className="relative min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/60 text-xs font-medium uppercase tracking-wider mb-6">
            Methodology
          </span>
          <h1 className="text-display-xl text-white mb-6">
            No Guesswork. Just Process.
          </h1>
          <p className="text-white/40 text-lg">
            We use a proven 4-step framework to ensure on-time delivery and predictable results.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative mb-20">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/30 via-white/15 to-transparent" />

          <div className="space-y-12">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.id}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                {/* Step Number Circle */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-black border-2 border-white/30 flex items-center justify-center z-10">
                  <span className="text-xl font-bold text-white">0{step.id}</span>
                </div>

                {/* Content Card */}
                <div className={`ml-24 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                        <step.icon size={20} className="text-white" />
                      </div>
                      <span className="text-xs text-white/30 font-mono">{step.duration}</span>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                    <p className="text-white/40 mb-6">{step.description}</p>
                    
                    <div className="border-t border-white/10 pt-6">
                      <h4 className="text-xs uppercase tracking-wider text-white/30 mb-4">Deliverables:</h4>
                      <ul className="space-y-2">
                        {step.deliverables.map((item, i) => (
                          <li key={i} className="flex items-center gap-3 text-white/60 text-sm">
                            <Check size={14} className="text-white/60" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs font-medium uppercase tracking-wider mb-4">
              Testimonials
            </span>
            <h2 className="text-display-lg text-white">Trusted by Founders</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="p-8 rounded-2xl bg-white/[0.02] border border-white/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="text-4xl text-white/20 mb-4">&ldquo;</div>
                <p className="text-white/50 italic mb-6">{testimonial.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white font-semibold">
                    {testimonial.initials}
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{testimonial.author}</h4>
                    <p className="text-white/30 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.button
            onClick={() => onNavigate('contact')}
            className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-all flex items-center gap-2 mx-auto"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Start Your Journey
            <ArrowRight size={18} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
