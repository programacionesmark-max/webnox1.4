'use client'

import { motion } from 'framer-motion'
import { 
  Palette, Code, TrendingUp, Check, 
  Globe, Smartphone, Database, Rocket,
  PenTool, BarChart3
} from 'lucide-react'

interface ServicesPageProps {
  onNavigate: (page: string) => void
}

const services = [
  {
    id: 1,
    icon: Palette,
    title: 'Design Partner',
    description: 'Your external design department. Branding, UI/UX, Social Media, and Presentations. All unified under a strategic vision to communicate absolute authority.',
    bestFor: 'Startups needing brand trust',
    includes: [
      'Strategic Branding Book',
      'High-Fidelity UI/UX Kits',
      'Social Media Templates',
      'Pitch Decks & Presentations'
    ],
    tech: 'Figma Experts'
  },
  {
    id: 2,
    icon: Code,
    title: 'Engineering',
    description: 'High-conversion landing pages, complex e-commerce, and scalable web applications. We build digital assets that outlive trends and load instantly.',
    bestFor: 'Custom functionality & Scale',
    includes: [
      'Next.js & React Architecture',
      'Headless E-commerce',
      'API Integrations & Automation',
      '99/100 Google Speed Score'
    ],
    tech: 'Full Stack'
  },
  {
    id: 3,
    icon: TrendingUp,
    title: 'Growth & ROI',
    description: 'A website is useless if it doesn\'t sell. We optimize every pixel to guide your visitors towards the purchase button using data-driven psychology.',
    bestFor: 'Revenue generation',
    includes: [
      'Technical SEO Audits',
      'CRO (Conversion) Experiments',
      'Analytics & Heatmaps',
      'Funnel Strategy Mapping'
    ],
    tech: 'ROI Focused'
  }
]

const techStack = [
  { icon: Globe, name: 'Frontend', tech: 'React, Next.js, TypeScript, Tailwind', level: 98 },
  { icon: Database, name: 'Backend', tech: 'Node.js, Python, PostgreSQL', level: 95 },
  { icon: Smartphone, name: 'Mobile', tech: 'React Native, Flutter, PWA', level: 90 },
  { icon: Rocket, name: 'Cloud & DevOps', tech: 'AWS, Vercel, Docker, CI/CD', level: 99 },
  { icon: PenTool, name: 'Design', tech: 'Figma, Adobe Suite, Blender', level: 100 },
  { icon: BarChart3, name: 'Analytics', tech: 'Google Analytics, Hotjar, Mixpanel', level: 92 }
]

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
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
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/70 text-xs font-medium uppercase tracking-wider mb-6">
            What We Deliver
          </span>
          <h1 className="text-display-xl text-white mb-6">
            We Solve Business Problems
          </h1>
          <p className="text-white/40 text-lg">
            More than just code and pixels. We provide comprehensive solutions to help you attract, convert, and retain customers.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="relative group p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/25 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
            >
              {/* Background Number */}
              <span className="absolute top-4 right-4 text-6xl font-bold text-white/[0.03]">
                0{service.id}
              </span>

              {/* Floating Tech Badge */}
              <motion.div
                className="absolute top-4 right-4 px-3 py-1 rounded bg-white/5 border border-white/15 text-white/60 text-xs font-mono"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              >
                {service.tech}
              </motion.div>

              {/* Icon */}
              <div className="mb-6">
                <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center">
                  <service.icon size={28} className="text-white" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-semibold text-white mb-3">{service.title}</h3>
              <p className="text-white/40 mb-4 leading-relaxed">{service.description}</p>
              <p className="text-white/60 text-sm mb-6">Best for: {service.bestFor}</p>

              {/* Includes List */}
              <div className="border-t border-white/10 pt-6">
                <h4 className="text-xs uppercase tracking-wider text-white/30 mb-4">Includes:</h4>
                <ul className="space-y-3">
                  {service.includes.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/60 text-sm">
                      <Check size={16} className="text-[#00ff88]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs font-medium uppercase tracking-wider mb-4">
              Tech Stack
            </span>
            <h2 className="text-display-lg text-white mb-4">Built for Speed & Scale</h2>
            <p className="text-white/30 max-w-2xl mx-auto">
              We use enterprise-grade technology to give you a competitive advantage. No outdated templates, only modern architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                className="p-6 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <tech.icon size={24} className="text-white/70" />
                  <h4 className="text-lg font-semibold text-white">{tech.name}</h4>
                </div>
                <p className="text-white/40 text-sm mb-4">{tech.tech}</p>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-white"
                    initial={{ width: 0 }}
                    animate={{ width: `${tech.level}%` }}
                    transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                  />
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
            className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-all"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Discuss Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
