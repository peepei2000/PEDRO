import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const CALENDLY_URL = 'https://calendly.com/ppgammb/30min'

export default function Cta() {
  return (
    <section id="agendar" className="relative bg-bg-primary overflow-hidden" style={{ paddingTop: 120, paddingBottom: 120 }}>
      {/* Intense gradient mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[600px] h-[600px] rounded-full opacity-25 blur-[100px]" style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)', top: '-20%', left: '10%', animation: 'float-slow 18s ease-in-out infinite' }} />
        <div className="absolute w-[500px] h-[500px] rounded-full opacity-20 blur-[80px]" style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)', bottom: '-10%', right: '10%', animation: 'float-slow 22s ease-in-out infinite reverse' }} />
        <div className="absolute w-[300px] h-[300px] rounded-full opacity-15 blur-[60px]" style={{ background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)', top: '30%', right: '30%', animation: 'float-slow 20s ease-in-out infinite' }} />
      </div>

      <div className="glow-divider" />
      <div className="container-main text-center relative z-10" style={{ paddingTop: 120 }}>
        <motion.h2 initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }} className="text-[44px] sm:text-[60px] lg:text-[80px] font-bold tracking-[-0.04em] leading-[1.05] text-text-primary">
          ¿Listo para digitalizar <br className="hidden sm:block" /><span className="gradient-text-animated">tu operación?</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.1 }} className="mt-6 text-[18px] sm:text-[21px] text-text-secondary leading-[1.4] max-w-[500px] mx-auto">
          Agenda una llamada de 30 minutos gratis. Te doy un diagnóstico inicial y un plan de acción concreto.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.2 }}>
          <motion.a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="group relative mt-10 inline-flex items-center gap-2 rounded-full px-10 py-5 text-[18px] font-semibold text-white" style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', boxShadow: '0 0 40px rgba(99,102,241,0.3)' }} whileHover={{ scale: 1.04, boxShadow: '0 0 60px rgba(99,102,241,0.5)' }} whileTap={{ scale: 0.97 }}>
            Agendar llamada gratis
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </motion.a>
          <p className="mt-5 text-[14px] text-text-muted">Sin compromiso · 100% gratis</p>
        </motion.div>
      </div>
    </section>
  )
}
