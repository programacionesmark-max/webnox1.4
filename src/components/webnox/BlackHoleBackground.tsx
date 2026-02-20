'use client'

import { useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'

export default function BlackHoleBackground() {
  // Generate particles once on mount
  const particles = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
    const count = isMobile ? 25 : 50
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * -15,
      orbitRadius: Math.random() * 250 + 80,
      direction: Math.random() > 0.5 ? 1 : -1,
      opacity: Math.random() * 0.7 + 0.2
    }))
  }, [])

  const risingParticles = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
    const count = isMobile ? 15 : 35
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 10 + 8,
      delay: Math.random() * -10
    }))
  }, [])

  const stars = useMemo(() => {
    return Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      duration: Math.random() * 2 + 1.5,
      delay: Math.random() * 2
    }))
  }, [])

  useEffect(() => {
    // Force re-render on resize to update particle count
    const handleResize = () => {
      // Components will re-render with new values
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Deep black base */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, #0f0f0f 0%, #050505 40%, #000000 100%)'
        }}
      />

      {/* Black Hole Core */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: 'min(700px, 85vw)', height: 'min(700px, 85vw)' }}
      >
        {/* Outer distortion rings */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`ring-${i}`}
            className="absolute inset-0 rounded-full"
            style={{
              border: `${1 + i * 0.3}px solid rgba(255, 255, 255, ${0.12 - i * 0.015})`,
              transform: `scale(${1 + i * 0.18})`
            }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{
              duration: 20 + i * 10,
              repeat: Infinity,
              ease: 'linear'
            }}
          />
        ))}

        {/* Accretion disk - outer */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(from 0deg, 
              transparent 0deg, rgba(255, 255, 255, 0.1) 40deg, 
              transparent 80deg, rgba(255, 255, 255, 0.06) 120deg,
              transparent 160deg, rgba(255, 255, 255, 0.12) 200deg,
              transparent 240deg, rgba(255, 255, 255, 0.08) 280deg,
              transparent 320deg, rgba(255, 255, 255, 0.1) 360deg
            )`,
            filter: 'blur(20px)'
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />

        {/* Inner accretion disk */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '70%',
            height: '70%',
            top: '15%',
            left: '15%',
            background: `conic-gradient(from 90deg, 
              transparent 0deg, rgba(255, 255, 255, 0.15) 50deg, 
              transparent 100deg, rgba(255, 255, 255, 0.2) 150deg,
              transparent 200deg, rgba(255, 255, 255, 0.1) 250deg,
              transparent 300deg, rgba(255, 255, 255, 0.18) 350deg,
              transparent 360deg
            )`,
            filter: 'blur(12px)'
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        />

        {/* Photon sphere */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '40%',
            height: '40%',
            top: '30%',
            left: '30%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
            filter: 'blur(8px)'
          }}
          animate={{ 
            scale: [1, 1.12, 1],
            opacity: [0.5, 0.9, 0.5]
          }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Event horizon */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '22%',
            height: '22%',
            top: '39%',
            left: '39%',
            background: 'radial-gradient(circle, #000000 0%, #000000 60%, rgba(0, 0, 0, 0.8) 100%)',
            boxShadow: `
              0 0 70px 35px rgba(0, 0, 0, 0.95),
              0 0 130px 70px rgba(0, 0, 0, 0.6),
              0 0 200px 100px rgba(0, 0, 0, 0.3)
            `
          }}
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Orbiting particles */}
        {particles.map((particle) => (
          <motion.div
            key={`orbit-${particle.id}`}
            className="absolute"
            style={{ left: '50%', top: '50%' }}
            animate={{ rotate: 360 * particle.direction }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: particle.delay
            }}
          >
            <div
              className="rounded-full"
              style={{
                width: particle.size,
                height: particle.size,
                background: `radial-gradient(circle, rgba(255, 255, 255, ${particle.opacity}) 0%, transparent 70%)`,
                transform: `translateX(${particle.orbitRadius}px)`
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Rising particles */}
      {risingParticles.map((particle) => (
        <motion.div
          key={`rising-${particle.id}`}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            bottom: 0,
            background: `radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, transparent 70%)`
          }}
          animate={{
            y: [0, -500],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeOut'
          }}
        />
      ))}

      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={`star-${star.id}`}
          className="absolute rounded-full"
          style={{
            width: star.size,
            height: star.size,
            left: `${star.x}%`,
            top: `${star.y}%`,
            background: `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2})`
          }}
          animate={{
            opacity: [0.2, 0.7, 0.2],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay
          }}
        />
      ))}

      {/* Heavy vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 25%, rgba(0, 0, 0, 0.65) 55%, rgba(0, 0, 0, 0.95) 100%)'
        }}
      />
    </div>
  )
}
