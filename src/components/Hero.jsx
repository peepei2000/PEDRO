import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const CALENDLY_URL = 'https://calendly.com/ppgammb/30min'

const headlineWords = ['Tu', 'negocio', 'merece']

const terminalLines = [
  { text: '~$ diagnóstico --empresa "Tu Pyme"', type: 'cmd' },
  { text: '→ Detectando procesos manuales...', type: 'out' },
  { text: '→ 6 hojas de Excel encontradas', type: 'out' },
  { text: '→ 0 dashboards activos', type: 'out' },
  { text: '~$ build --sistema-a-medida', type: 'cmd' },
  { text: '✓ Listo en 2 semanas. 10x más barato.', type: 'success' },
]

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })

  const orbY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const terminalY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const terminalScale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-bg-primary" style={{ paddingTop: 140, paddingBottom: 120 }}>
      {/* Floating gradient orbs */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: orbY }}>
        <div className="absolute w-[700px] h-[700px] rounded-full opacity-30 blur-[120px]" style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)', top: '-30%', left: '-10%', animation: 'float-slow 18s ease-in-out infinite' }} />
        <div className="absolute w-[600px] h-[600px] rounded-full opacity-25 blur-[100px]" style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)', top: '-10%', right: '-15%', animation: 'float-slow 22s ease-in-out infinite reverse' }} />
        <div className="absolute w-[400px] h-[400px] rounded-full opacity-20 blur-[80px]" style={{ background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)', bottom: '10%', left: '30%', animation: 'float-slow 20s ease-in-out infinite' }} />
      </motion.div>

      <motion.div className="container-main text-center relative z-10" style={{ y: contentY }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-accent-blue text-[17px] font-semibold mb-6"
        >
          Operaciones sin ERP.
        </motion.p>

        {/* Word-by-word stagger headline */}
        <h1 className="text-[52px] sm:text-[72px] lg:text-[96px] font-bold leading-[1.05] tracking-[-0.04em] text-text-primary">
          {headlineWords.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="inline-block"
            >
              {word}
            </motion.span>
          )).reduce((acc, el, i) => i === 0 ? [el] : [...acc, ' ', el], [])}
          <br className="hidden sm:block" />
          <motion.span
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.7, delay: 0.3 + headlineWords.length * 0.12 }}
            className="gradient-text-animated"
          >
            sistemas que funcionen.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-6 text-[19px] sm:text-[22px] text-text-secondary leading-[1.4] max-w-[600px] mx-auto"
        >
          Diseño y construyo sistemas operativos a medida para pymes. Sin SAP. Sin Oracle. 10x más rápido y económico.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full px-8 py-4 text-[17px] font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', boxShadow: '0 0 40px rgba(99,102,241,0.25)' }}
            whileHover={{ scale: 1.04, boxShadow: '0 0 60px rgba(99,102,241,0.4)' }}
            whileTap={{ scale: 0.97 }}
          >
            Agendar llamada gratis
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </motion.a>
          <a
            href="#servicios"
            className="inline-flex items-center gap-1.5 rounded-full px-6 py-3.5 text-[16px] font-medium text-white/70 hover:text-white border border-white/10 hover:border-white/20 transition-all"
          >
            Conoce más
            <ArrowRight size={14} />
          </a>
        </motion.div>
      </motion.div>

      {/* Terminal mockup with parallax */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="container-main mt-20 hidden md:block relative z-10"
        style={{ y: terminalY, scale: terminalScale }}
      >
        <div className="mx-auto max-w-[720px] glass-card overflow-hidden" style={{ boxShadow: '0 0 60px rgba(99,102,241,0.15), 0 25px 50px rgba(0,0,0,0.4)' }}>
          {/* Gradient top accent */}
          <div className="h-[2px]" style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)' }} />
          <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/[0.06]">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-auto font-mono text-[11px] text-white/30">pedro — ops</span>
          </div>
          <div className="p-6 font-mono text-[13px] leading-[1.8] space-y-1">
            {terminalLines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 1.6 + i * 0.2 }}
                className={
                  line.type === 'cmd' ? 'text-white/80' :
                  line.type === 'success' ? 'text-emerald-400' :
                  'text-white/40'
                }
              >
                {line.type === 'cmd' && <span className="text-accent-blue">~$</span>}{' '}
                {line.text.replace('~$ ', '')}
              </motion.p>
            ))}
            {/* Blinking cursor */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1, repeat: Infinity, delay: 3.2 }}
              className="inline-block w-2 h-4 bg-accent-blue/70 ml-1"
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
