'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface FloatingObject {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
  symbol: string
}

const symbols = ['{ }', '</>', '//', '01', ';', '[]', '()', '&&', '||', '=>']

export default function FloatingObjects() {
  const [objects, setObjects] = useState<FloatingObject[]>([])

  useEffect(() => {
    const objectCount = typeof window !== 'undefined' && window.innerWidth < 768 ? 5 : 10
    const newObjects: FloatingObject[] = []

    for (let i = 0; i < objectCount; i++) {
      newObjects.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.5 + 0.8,
        duration: Math.random() * 20 + 15,
        delay: Math.random() * -20,
        symbol: symbols[Math.floor(Math.random() * symbols.length)]
      })
    }
    setObjects(newObjects)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
      {objects.map((obj) => (
        <motion.div
          key={obj.id}
          className="absolute font-mono text-white/5 select-none"
          style={{
            left: `${obj.x}%`,
            fontSize: `${obj.size}rem`,
            fontWeight: 700
          }}
          initial={{ y: '100vh', opacity: 0, rotate: 0 }}
          animate={{
            y: '-20vh',
            opacity: [0, 0.05, 0.05, 0],
            rotate: 360
          }}
          transition={{
            duration: obj.duration,
            repeat: Infinity,
            delay: obj.delay,
            ease: 'linear'
          }}
        >
          {obj.symbol}
        </motion.div>
      ))}

      {/* Floating geometric shapes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`shape-${i}`}
          className="absolute border border-white/10"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
            width: `${30 + i * 10}px`,
            height: `${30 + i * 10}px`,
            borderRadius: i % 2 === 0 ? '50%' : '8px'
          }}
          animate={{
            y: [-10, 10, -10],
            rotate: [0, 180, 360],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5
          }}
        />
      ))}

      {/* Glowing dots */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute w-1 h-1 rounded-full bg-white/20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 2
          }}
        />
      ))}
    </div>
  )
}
