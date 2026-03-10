import { motion } from 'framer-motion'
import { useMouseGlow } from '../../hooks/useAnimations'

export default function GlowCard({ children, className = '', glowColor = 'rgba(139,92,246,0.15)' }) {
  const { position, isHovering, handlers } = useMouseGlow()

  return (
    <motion.div
      {...handlers}
      className={`relative overflow-hidden rounded-3xl border border-white/[0.06] bg-bg-card p-8 transition-colors duration-300 hover:border-white/[0.12] ${className}`}
      whileHover={{ y: -4, transition: { duration: 0.3 } }}
    >
      {isHovering && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: 1,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${glowColor}, transparent 40%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
