'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, MapPin, Cpu, Send, Check, Loader2 } from 'lucide-react'

interface ContactPageProps {
  onNavigate: (page: string) => void
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    budget: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')
    
    try {
      const response = await fetch('https://formspree.io/f/xgvnpjpp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.service,
          budget: formData.budget,
          message: formData.message
        })
      })

      if (response.ok) {
        setIsSubmitted(true)
        setFormData({ name: '', email: '', service: '', budget: '', message: '' })
        setTimeout(() => setIsSubmitted(false), 5000)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please check your connection.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section className="relative min-h-screen pt-20 sm:pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/60 text-xs font-medium uppercase tracking-wider mb-4 sm:mb-6">
            Get In Touch
          </span>
          <h1 className="text-display-xl text-white mb-3 sm:mb-6">
            Let&apos;s Build Something Great
          </h1>
          <p className="text-white/40 text-base sm:text-lg px-4">
            Ready to transform your digital presence? Tell us about your project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4">
            {[
              {
                icon: Mail,
                title: 'Email Us',
                value: 'contact@webnox.online',
                description: 'Direct line'
              },
              {
                icon: MapPin,
                title: 'Location',
                value: 'Sint Willebrord, NL',
                description: 'Remote-first'
              },
              {
                icon: Cpu,
                title: 'Availability',
                value: '2 Slots Q1 2026',
                description: 'Open for projects'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="p-4 sm:p-6 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-start gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors flex-shrink-0">
                    <item.icon size={20} className="text-white/70 sm:w-5.5 sm:h-5.5" />
                  </div>
                  <div className="text-center sm:text-left lg:text-left">
                    <h3 className="text-white font-medium text-sm sm:text-base">{item.title}</h3>
                    <p className="text-white text-xs sm:text-sm">{item.value}</p>
                    <p className="text-white/30 text-xs hidden sm:block">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Response Time */}
            <motion.div
              className="p-4 sm:p-6 rounded-xl bg-[#00ff88]/5 border border-[#00ff88]/20 sm:col-span-3 lg:col-span-1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center justify-center sm:justify-start lg:justify-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse flex-shrink-0" />
                <span className="text-[#00ff88] text-xs sm:text-sm font-medium">Response within 24 hours</span>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="p-5 sm:p-8 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div>
                  <label className="block text-white/50 text-sm mb-2">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm sm:text-base placeholder:text-white/30 focus:border-white/40 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white/50 text-sm mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm sm:text-base placeholder:text-white/30 focus:border-white/40 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
                <div>
                  <label className="block text-white/50 text-sm mb-2">Service Type *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm sm:text-base focus:border-white/40 focus:outline-none transition-colors appearance-none cursor-pointer"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23888' viewBox='0 0 256 256'%3E%3Cpath d='M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 1rem center'
                    }}
                  >
                    <option value="" className="bg-black">Select service...</option>
                    <option value="Website Design/Redesign" className="bg-black">Website Design / Redesign</option>
                    <option value="E-commerce Store" className="bg-black">E-commerce Store</option>
                    <option value="Brand Identity" className="bg-black">Brand Identity</option>
                    <option value="Monthly Subscription" className="bg-black">Monthly Subscription</option>
                    <option value="Strategic Consulting" className="bg-black">Strategic Consulting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/50 text-sm mb-2">Budget Range *</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm sm:text-base focus:border-white/40 focus:outline-none transition-colors appearance-none cursor-pointer"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23888' viewBox='0 0 256 256'%3E%3Cpath d='M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 1rem center'
                    }}
                  >
                    <option value="" className="bg-black">Select budget...</option>
                    <option value="Under €1,000" className="bg-black">Under €1,000</option>
                    <option value="€1,500 - €2,500" className="bg-black">€1,500 - €2,500</option>
                    <option value="€2,500 - €3,500" className="bg-black">€2,500 - €3,500</option>
                    <option value="€3,500+" className="bg-black">€3,500+</option>
                    <option value="Monthly Subscription" className="bg-black">Monthly Subscription</option>
                  </select>
                </div>
              </div>

              <div className="mb-4 sm:mb-6">
                <label className="block text-white/50 text-sm mb-2">Project Details *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your project, goals, timeline..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white text-sm sm:text-base placeholder:text-white/30 focus:border-white/40 focus:outline-none transition-colors resize-none"
                />
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center"
                >
                  {error}
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className={`w-full py-3 sm:py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all text-sm sm:text-base ${
                  isSubmitted
                    ? 'bg-[#00ff88] text-black'
                    : 'bg-white text-black hover:bg-white/90'
                } disabled:opacity-80`}
                whileTap={!isSubmitting && !isSubmitted ? { scale: 0.98 } : {}}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : isSubmitted ? (
                  <>
                    <Check size={18} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </motion.button>

              <p className="text-center text-white/20 text-xs mt-4">
                By submitting, you agree to our privacy policy.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
