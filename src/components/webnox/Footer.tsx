'use client'

import { motion } from 'framer-motion'
import { Instagram, Linkedin, Twitter, Mail, MapPin, Zap } from 'lucide-react'

interface FooterProps {
  onNavigate: (page: string) => void
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear()

  const handleNavClick = (page: string) => {
    onNavigate(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-10 border-t border-white/5 bg-black">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1">
            <motion.button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-1.5 mb-3"
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-xl lg:text-2xl font-bold tracking-tight text-white">WEBNOX</span>
              <span className="text-[8px] lg:text-[10px] text-white/60 -mt-1">®</span>
            </motion.button>
            <p className="text-white/30 text-xs sm:text-sm leading-relaxed mb-4 max-w-xs">
              Elite Digital Partner. Engineering high-performance digital assets from the Netherlands.
            </p>
            
            <div className="space-y-1.5 text-[10px] sm:text-xs text-white/30 font-mono">
              <div className="flex items-center gap-2">
                <MapPin size={12} className="text-white/40 flex-shrink-0" />
                <span>Sint Willebrord, Netherlands</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={12} className="text-white/40 flex-shrink-0" />
                <span>KvK: 20245735</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={12} className="text-white/40 flex-shrink-0" />
                <span>contact@webnox.online</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-4">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Twitter, href: '#', label: 'Twitter' }
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white/40 hover:text-white hover:border-white/20 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={16} className="sm:w-[18px] sm:h-[18px]" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-white text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {['Home', 'Services', 'Projects', 'Process', 'Pricing', 'Contact'].map((item) => (
                <li key={item}>
                  <motion.button
                    onClick={() => handleNavClick(item.toLowerCase())}
                    className="text-white/30 sm:text-white/40 text-xs sm:text-sm hover:text-white transition-colors"
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4">
              Expertise
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                'Strategic Design',
                'Next.js Development',
                'E-commerce Solutions',
                'Brand Identity',
                'SEO & Growth'
              ].map((item) => (
                <li key={item}>
                  <motion.button
                    onClick={() => handleNavClick('services')}
                    className="text-white/30 sm:text-white/40 text-xs sm:text-sm hover:text-white transition-colors"
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4">
              Status
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00ff88] animate-pulse" />
                <span className="text-white/50 sm:text-white/60 text-xs sm:text-sm">Available for Q1 2026</span>
              </div>
              
              <p className="text-white/20 sm:text-white/30 text-[10px] sm:text-xs leading-relaxed hidden sm:block">
                We typically respond within 24 hours.
              </p>

              <motion.button
                onClick={() => handleNavClick('contact')}
                className="w-full px-3 py-2.5 sm:px-4 sm:py-3 bg-white text-black text-xs sm:text-sm font-semibold rounded-lg hover:bg-white/90 transition-all"
                whileTap={{ scale: 0.98 }}
              >
                Book Free Audit
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/15 sm:text-white/20 text-[10px] sm:text-xs text-center sm:text-left">
            © {currentYear} WEBNOX. Registered in The Netherlands.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00ff88] animate-pulse" />
            <span className="text-[#00ff88]/60 sm:text-[#00ff88]/70 text-[10px] sm:text-xs">Operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
