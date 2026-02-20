'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Check, Zap, Users, Clock, TrendingUp } from 'lucide-react'

interface HomePageProps {
  onNavigate: (page: string) => void
}

const stats = [
  { value: '150+', label: 'Projects', icon: Zap },
  { value: '98%', label: 'Retention', icon: Users },
  { value: '24h', label: 'Response', icon: Clock },
  { value: '350%', label: 'Avg. ROI', icon: TrendingUp }
]

const techStack = [
  'NEXT.JS', 'REACT', 'TYPESCRIPT', 'STRIPE', 'AWS', 'SANITY', 
  'SHOPIFY', 'VERCEL', 'NODE.JS', 'TAILWIND'
]

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20 pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          {/* Status Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00ff88] animate-pulse" />
            <span className="text-[#00ff88] text-xs sm:text-sm font-medium">2 Slots Available Q1 2026</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="text-display-mega text-white mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="block">Silent Engineering.</span>
            <span className="block gradient-text">Loud Results.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="text-base sm:text-lg lg:text-xl text-white/50 leading-relaxed max-w-2xl mb-6 sm:mb-8 px-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Stop renting your digital presence. Own a high-performance asset. 
            We engineer premium websites designed to scale brands and automate revenue.
          </motion.p>

          {/* Benefits */}
          <motion.div
            className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-10 px-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {[
              'For Visionary Startups',
              'For Established SMEs',
              '100% ROI Focused'
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/40 text-xs sm:text-sm">
                <Check size={14} className="text-white flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12 sm:mb-16 px-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.button
              onClick={() => onNavigate('contact')}
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-all flex items-center justify-center gap-2 group text-sm sm:text-base"
              whileTap={{ scale: 0.98 }}
            >
              Start Your Project
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform sm:w-[18px] sm:h-[18px]" />
            </motion.button>
            <motion.button
              onClick={() => onNavigate('projects')}
              className="px-6 sm:px-8 py-3.5 sm:py-4 bg-transparent border border-white/20 text-white font-medium rounded-xl hover:bg-white/5 hover:border-white/40 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
              whileTap={{ scale: 0.98 }}
            >
              View Our Work
            </motion.button>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 pt-6 sm:pt-8 border-t border-white/10 mx-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center sm:text-left"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              >
                <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-1">
                  <stat.icon size={14} className="text-white/60 sm:w-4 sm:h-4" />
                  <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">{stat.value}</span>
                </div>
                <span className="text-white/30 text-[10px] sm:text-xs uppercase tracking-wider">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Tech Stack Marquee */}
        <motion.div
          className="mt-10 sm:mt-16 overflow-hidden opacity-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="flex gap-6 sm:gap-8 animate-marquee whitespace-nowrap">
            {[...techStack, ...techStack].map((tech, index) => (
              <span
                key={index}
                className="text-white/50 font-mono text-[10px] sm:text-xs uppercase tracking-widest"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  )
}
