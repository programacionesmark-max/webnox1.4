'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ExternalLink, ChevronDown, ChevronUp, Award } from 'lucide-react'

interface ProjectsPageProps {
  onNavigate: (page: string) => void
}

const projects = [
  {
    id: 1,
    title: 'NØMADIC CO.',
    category: 'Fashion E-commerce',
    description: 'Re-architecture of an urban fashion brand. Migrated from template to headless architecture to handle high-traffic drops without crashing.',
    metrics: [
      { value: '+40%', label: 'Revenue', color: 'text-[#00ff88]' },
      { value: '1.2s', label: 'Load Time', color: 'text-white' },
      { value: '98', label: 'SEO Score', color: 'text-white' }
    ],
    techStack: ['Next.js 14', 'Shopify Headless', 'Framer Motion', 'Stripe', 'Sanity CMS'],
    details: 'We implemented a custom checkout flow that reduced cart abandonment by 15%. The new visual storytelling engine allows the brand to launch campaigns in minutes.',
    url: 'https://nomadic.website'
  },
  {
    id: 2,
    title: 'AContraBarra',
    category: 'Hospitality',
    description: 'Automated reservation engine for a high-end cocktail bar. Reduced staff admin time while increasing table turnover rate.',
    metrics: [
      { value: '+60%', label: 'Bookings', color: 'text-[#00ff88]' },
      { value: '-15h', label: 'Admin/Week', color: 'text-white' },
      { value: '#1', label: 'Local SEO', color: 'text-white' }
    ],
    techStack: ['React', 'Node.js', 'Twilio API', 'Google Maps API'],
    details: 'Implemented SMS reminders reducing no-shows to near zero. The system automatically manages waitlists and table assignments.',
    url: 'https://acontrabarra.es'
  },
  {
    id: 3,
    title: 'La Cena by Nola',
    category: 'Restaurant',
    description: 'Multi-tenant dashboard controlling 5 restaurant locations. Unified inventory, menu management, and customer data platform.',
    metrics: [
      { value: '5', label: 'Locations', color: 'text-white' },
      { value: 'Sync', label: 'Real-time', color: 'text-[#00ff88]' },
      { value: '1k+', label: 'Daily Users', color: 'text-white' }
    ],
    techStack: ['MongoDB', 'Express', 'React Dashboard', 'Socket.io'],
    details: 'Managers can now update menus across all 5 locations in one click. Centralized data collection allows for enterprise-level marketing campaigns.',
    url: 'https://lacenabynola.com'
  }
]

export default function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <section className="relative min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/60 text-xs font-medium uppercase tracking-wider mb-6">
            Selected Works
          </span>
          <h1 className="text-display-xl text-white mb-4 sm:mb-6">
            Digital Masterpieces
          </h1>
          <p className="text-white/40 text-base sm:text-lg px-4">
            Engineered for conversion, designed for impact. We don&apos;t just build websites; we build revenue systems.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="relative rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Visual Header */}
              <div className="h-32 sm:h-40 relative overflow-hidden bg-gradient-to-br from-white/5 to-transparent">
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center">
                    <Award size={24} className="text-white/60 sm:w-7 sm:h-7" />
                  </div>
                </motion.div>
                {/* Category Badge */}
                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-white/60 text-xs font-mono">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-white/40 text-sm mb-4 line-clamp-2">{project.description}</p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 py-3 sm:py-4 border-y border-white/10">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="text-center">
                      <span className={`block text-base sm:text-lg font-bold ${metric.color}`}>{metric.value}</span>
                      <span className="text-white/30 text-xs">{metric.label}</span>
                    </div>
                  ))}
                </div>

                {/* Expandable Details */}
                <motion.div
                  initial={false}
                  animate={{ height: expandedId === project.id ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4">
                    <h4 className="text-xs uppercase tracking-wider text-white/30 mb-2">Tech Stack</h4>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-white/5 border border-white/10 rounded text-white/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="text-white/30 text-sm">{project.details}</p>
                  </div>
                </motion.div>

                {/* Actions */}
                <div className="flex gap-2 sm:gap-3 mt-4">
                  <motion.button
                    onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                    className="flex-1 px-3 py-2 sm:py-2.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm flex items-center justify-center gap-2 hover:bg-white/10 transition-all active:scale-[0.98]"
                    whileTap={{ scale: 0.98 }}
                  >
                    {expandedId === project.id ? 'Less' : 'Details'}
                    {expandedId === project.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </motion.button>
                  <motion.a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 sm:py-2.5 bg-white text-black rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-white/90 transition-all active:scale-[0.98]"
                    whileTap={{ scale: 0.98 }}
                  >
                    Visit
                    <ExternalLink size={14} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-10 sm:mt-16 p-6 sm:p-8 rounded-xl sm:rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">Ready to Build Something Great?</h3>
          <p className="text-white/40 mb-6 max-w-xl mx-auto text-sm sm:text-base px-4">
            Every project starts with a conversation. Let&apos;s discuss your vision and see how we can help.
          </p>
          <motion.button
            onClick={() => onNavigate('contact')}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-all active:scale-[0.98]"
            whileTap={{ scale: 0.98 }}
          >
            Start Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
