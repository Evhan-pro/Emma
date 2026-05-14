'use client'
import { motion } from 'framer-motion'

export function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-brun overflow-hidden">
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2B1A12] via-[#5E2D14] to-[#3D2B1F]" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end px-10 md:px-16 pb-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-dm text-[11px] tracking-[0.2em] uppercase text-ivory/50 mb-4"
        >
          Designer graphique & directrice artistique
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="font-syne font-black leading-[0.9] tracking-tight text-ivory"
          style={{ fontSize: 'clamp(56px, 10vw, 136px)' }}
        >
          Emma<br />
          <span className="text-coral">Ely</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="font-dm text-[13px] tracking-[0.08em] uppercase text-ivory/40 mt-6"
        >
          Paris — Identité · Web · Édition · Affiche
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute right-10 bottom-10 flex flex-col items-center gap-3"
      >
        <span
          className="font-dm text-[10px] tracking-[0.15em] uppercase text-ivory/30"
          style={{ writingMode: 'vertical-rl' }}
        >
          Scroll
        </span>
        <motion.div
          className="w-px h-12 bg-ivory/25"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
