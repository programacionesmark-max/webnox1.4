'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Check, Zap, ArrowRight } from 'lucide-react'

interface PricingPageProps {
  onNavigate: (page: string) => void
}

const projectPlans = [
  {
    name: 'Conversion Landing',
    price: '€850',
    description: 'High-impact single page to validate ideas or capture leads.',
    payment: 'Split payment available (50/50)',
    features: [
      { text: 'Goal: Leads & Sales', highlight: true },
      'One-Page Scroll Design',
      'Mobile First Optimization',
      'Copywriting Assistance',
      'Contact Form Integration',
      'Speed Optimization'
    ],
    popular: false
  },
  {
    name: 'Corporate System',
    price: '€1,800',
    description: 'Complete brand presence to establish authority in your market.',
    payment: 'Split payment available (50/25/25)',
    features: [
      { text: 'Goal: Brand Authority', highlight: true },
      'Up to 8 Strategic Pages',
      'CMS for Blog/News',
      'Custom Animations',
      'Advanced SEO Setup',
      'Multi-language Ready',
      'Video Training Included'
    ],
    popular: true
  },
  {
    name: 'Pro E-Commerce',
    price: 'From €2,800',
    description: 'Robust online store engineered for high transaction volume.',
    payment: 'Financing options available',
    features: [
      { text: 'Goal: Sales Automation', highlight: true },
      'Shopify Plus or Custom Next.js',
      'Payment Gateway Setup',
      'Email Marketing Integration',
      'Product Migration (up to 50)',
      'Analytics Dashboard',
      'Abandoned Cart Flows'
    ],
    popular: false
  }
]

const subscriptionPlans = [
  {
    name: 'Web Care',
    price: '€75',
    period: '/mo',
    description: 'Peace of mind. We keep your site secure and fast.',
    savings: 'Save €150 on yearly plan',
    features: [
      'Premium Hosting Included',
      'Daily Cloud Backups',
      'Security Updates & Patches',
      '2h Tech Support/month',
      'Uptime Monitoring',
      'Monthly Report'
    ]
  },
  {
    name: 'Design Only',
    price: '€650',
    period: '/mo',
    description: 'Your external graphic design department.',
    savings: 'Pause or cancel anytime',
    features: [
      'Unlimited Design Requests',
      'Branding, Social, UI/UX',
      'One request at a time',
      '48h Average Turnaround',
      'Source Files Included',
      'Slack Communication'
    ]
  },
  {
    name: 'Full Partner',
    price: '€950',
    period: '/mo',
    description: 'Design + Development. The ultimate growth engine.',
    savings: 'Most Popular for Startups',
    features: [
      { text: 'Everything in Design', bold: true },
      { text: 'Plus: Web Development', bold: true },
      'Landing Pages & Funnels',
      'Priority Support (Slack)',
      'Basic SEO Optimization',
      'No long-term contracts'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Dedicated squad for scaling companies.',
    savings: 'Contact for quote',
    features: [
      '2 Concurrent Requests',
      'Dedicated Project Manager',
      'Weekly Strategy Calls',
      'Advanced CRO & Data',
      'White Label Option',
      'NDA Signing'
    ]
  }
]

const faqs = [
  {
    question: 'Why are you more expensive than a freelancer?',
    answer: 'We sit in the sweet spot. Freelancers can be unreliable and often lack the full skill set (design + dev + strategy). We provide agency-level quality and reliability without the agency-level overhead costs. You pay for senior talent and results, not for our office rent.'
  },
  {
    question: 'Is there a long-term contract for subscriptions?',
    answer: 'No. You can pause or cancel anytime. If you don\'t have work for us next month, just pause your subscription and resume when you do. We believe we should earn your business every single month.'
  },
  {
    question: 'What is the average delivery time?',
    answer: 'For subscriptions, most design tasks are delivered in 24-48 hours. Complex dev tasks take 2-4 days. For fixed projects: Landing Pages (2-3 weeks), Corporate Websites (4-6 weeks), E-commerce (6-8 weeks).'
  },
  {
    question: 'Who owns the intellectual property?',
    answer: 'You do. 100%. Once the invoice is paid, all code, designs, and assets belong to you. We don\'t hold your business hostage. We provide a full handover of files and credentials upon completion.'
  },
  {
    question: 'Do you provide hosting and domain?',
    answer: 'We can handle it for you via our "Web Care" plan. If you prefer to manage it yourself, we will guide you on the best providers (we recommend Vercel for frontend and AWS/DigitalOcean for backend).'
  },
  {
    question: 'Do you work with templates?',
    answer: 'No. We build custom solutions tailored to your specific business goals. Templates are bloated, slow, and hard to scale. We build assets that are meant to last and perform.'
  }
]

export default function PricingPage({ onNavigate }: PricingPageProps) {
  const [activeTab, setActiveTab] = useState<'projects' | 'subscriptions'>('projects')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <section className="relative min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/60 text-xs font-medium uppercase tracking-wider mb-6">
            Transparent Investment
          </span>
          <h1 className="text-display-xl text-white mb-6">
            Choose Your Growth Path
          </h1>
          <p className="text-white/40 text-lg">
            Simple pricing. No hidden fees. Select a one-time project or a recurring partnership.
          </p>
        </motion.div>

        {/* Pricing Toggle */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="inline-flex p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'projects'
                  ? 'bg-white text-black'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              Fixed Projects
            </button>
            <button
              onClick={() => setActiveTab('subscriptions')}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'subscriptions'
                  ? 'bg-white text-black'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              Monthly Partners
            </button>
          </div>
        </motion.div>

        {/* Project Plans */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
            {projectPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                className={`relative p-8 rounded-2xl ${
                  plan.popular 
                    ? 'bg-gradient-to-b from-white/10 to-transparent border-2 border-white/30' 
                    : 'bg-white/[0.02] border border-white/10'
                }`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-xs font-semibold rounded-full">
                    MOST POPULAR
                  </span>
                )}
                
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <p className="text-white/40 text-sm mb-4">{plan.description}</p>
                
                <div className="text-4xl font-bold text-white mb-2">{plan.price}</div>
                <p className="text-white/30 text-xs mb-6">{plan.payment}</p>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <Check size={16} className="text-white/60 mt-0.5 flex-shrink-0" />
                      <span className={typeof feature === 'object' && feature.highlight ? 'text-white font-medium' : 'text-white/50'}>
                        {typeof feature === 'object' ? feature.text : feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <motion.button
                  onClick={() => onNavigate('contact')}
                  className={`w-full py-3 rounded-xl font-medium transition-all ${
                    plan.popular
                      ? 'bg-white text-black hover:bg-white/90'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {plan.popular ? 'Start Now' : 'Get Started'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        )}

        {/* Subscription Plans */}
        {activeTab === 'subscriptions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {subscriptionPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                className={`relative p-6 rounded-2xl ${
                  plan.popular 
                    ? 'bg-gradient-to-b from-white/10 to-transparent border-2 border-white/30' 
                    : 'bg-white/[0.02] border border-white/10'
                }`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-white text-black text-xs font-semibold rounded-full whitespace-nowrap">
                    POPULAR
                  </span>
                )}
                
                <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                <p className="text-white/30 text-xs mb-3">{plan.description}</p>
                
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  <span className="text-white/30">{plan.period}</span>
                </div>
                <p className="text-white/50 text-xs mb-6">{plan.savings}</p>
                
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs">
                      <Check size={14} className="text-white/60 mt-0.5 flex-shrink-0" />
                      <span className={typeof feature === 'object' && feature.bold ? 'text-white font-medium' : 'text-white/40'}>
                        {typeof feature === 'object' ? feature.text : feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                <motion.button
                  onClick={() => onNavigate('contact')}
                  className={`w-full py-2.5 rounded-lg text-sm font-medium transition-all ${
                    plan.popular
                      ? 'bg-white text-black hover:bg-white/90'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Subscribe
                </motion.button>
              </motion.div>
            ))}
          </div>
        )}

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/40 text-xs font-medium uppercase tracking-wider mb-4">
              FAQ
            </span>
            <h2 className="text-display-lg text-white">Common Questions</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="rounded-xl border border-white/10 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <h3 className="text-white font-medium">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-white/60 flex-shrink-0"
                  >
                    <Zap size={20} />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === index ? 'auto' : 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 text-white/40">{faq.answer}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16 p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <h3 className="text-2xl font-semibold text-white mb-3">Not sure which plan is right?</h3>
          <p className="text-white/40 mb-6 max-w-xl mx-auto">
            Book a free 15-min strategy call and we&apos;ll tell you exactly what you need (even if it&apos;s not us).
          </p>
          <motion.button
            onClick={() => onNavigate('contact')}
            className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-white/90 transition-all flex items-center gap-2 mx-auto"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Book Strategy Call
            <ArrowRight size={18} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
