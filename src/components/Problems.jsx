import { motion } from 'framer-motion'
import { FileSpreadsheet, DollarSign, EyeOff, RefreshCw, Unplug, BarChart3 } from 'lucide-react'
import GlowCard from './ui/GlowCard'
import { staggerContainer, fadeUpSpring } from '../hooks/useAnimations'

const items = [
  { icon: FileSpreadsheet, title: 'Datos dispersos', desc: 'Tu info vive en 15 Excels, 3 correos y WhatsApp.', color: '#3b82f6' },
  { icon: DollarSign, title: 'ERP carísimo', desc: 'SAP/Oracle cuestan $50k–$500k+ y tardan meses.', color: '#8b5cf6' },
  { icon: EyeOff, title: 'Cero visibilidad', desc: 'No sabes cómo va tu operación en tiempo real.', color: '#ec4899' },
  { icon: RefreshCw, title: 'Tareas manuales', desc: 'Copias datos a mano y repites procesos a diario.', color: '#06b6d4' },
  { icon: Unplug, title: 'Sistemas desconectados', desc: 'Tu facturación no habla con tu inventario ni CRM.', color: '#f59e0b' },
  { icon: BarChart3, title: 'Sin métricas', desc: 'Decisiones a ciegas, sin dashboards ni KPIs.', color: '#10b981' },
]

export default function Problems() {
  return (
    <section className="relative bg-bg-primary overflow-hidden" style={{ paddingTop: 120, paddingBottom: 120 }}>
      {/* Dot grid background */}
      <div className="dot-grid absolute inset-0 opacity-40" />

      <div className="container-main text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-[40px] sm:text-[56px] font-bold tracking-[-0.04em] leading-[1.05] text-text-primary"
        >
          ¿Te suena <span className="gradient-text-animated">familiar</span>?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 text-[19px] sm:text-[21px] text-text-secondary leading-[1.4] max-w-[600px] mx-auto"
        >
          Si te identificas con al menos dos de estos problemas, estás perdiendo tiempo y dinero todos los días.
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {items.map((item) => (
            <motion.div key={item.title} variants={fadeUpSpring}>
              <GlowCard glowColor={item.color} className="p-8 text-left h-full">
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-full"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                >
                  <item.icon size={22} style={{ color: item.color }} strokeWidth={1.5} />
                </div>
                <h3 className="text-[17px] font-semibold tracking-[-0.01em] mb-2 text-text-primary">{item.title}</h3>
                <p className="text-[15px] text-text-secondary leading-relaxed">{item.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 inline-flex items-center gap-3 rounded-full px-6 py-3"
          style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)' }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
          </span>
          <span className="text-[14px] text-red-300/80">El 73% de las pymes opera con herramientas desconectadas</span>
        </motion.div>
      </div>
    </section>
  )
}
