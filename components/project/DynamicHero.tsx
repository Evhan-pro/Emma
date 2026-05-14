'use client'
import { motion } from 'framer-motion'

interface Props {
  name: string
  subtitle: string
  tagline: string
}

export function DynamicHero({ name, subtitle, tagline }: Props) {
  const parts = name.trim().split(' ')
  const firstName = parts[0]
  const lastName = parts.slice(1).join(' ')

  return (
    <section className="relative w-full h-screen bg-brun overflow-hidden">
      {/* Noise */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#2B1A12] via-[#5E2D14] to-[#3D2B1F]" />

      <div className="absolute inset-0 flex flex-col justify-end px-10 md:px-16 pb-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{ fontSize: 'var(--font-size-small)', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.5)', marginBottom: '16px', fontFamily: 'var(--font-dm, sans-serif)' }}
        >
          {subtitle}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{
            fontSize: 'var(--font-size-hero)',
            fontWeight: 'var(--font-weight-title)',
            letterSpacing: 'var(--letter-spacing)',
            lineHeight: 0.9,
            color: 'var(--ivory)',
            fontFamily: 'var(--font-syne, sans-serif)',
          }}
        >
          {firstName}<br />
          <span style={{ color: 'var(--coral)' }}>{lastName}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          style={{ fontSize: 'var(--font-size-small)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.4)', marginTop: '24px', fontFamily: 'var(--font-dm, sans-serif)' }}
        >
          {tagline}
        </motion.p>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute right-10 bottom-10 flex flex-col items-center gap-3"
      >
        <span style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(245,240,232,0.3)', writingMode: 'vertical-rl' }}>
          Scroll
        </span>
        <motion.div
          style={{ width: '1px', height: '48px', background: 'rgba(245,240,232,0.25)' }}
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}