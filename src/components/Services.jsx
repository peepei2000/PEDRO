import { useCallback } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, Zap, Receipt, Users, ClipboardList, Plug } from 'lucide-react'
import { staggerContainer, fadeUpSpring } from '../hooks/useAnimations'

const services = [
  { icon: LayoutDashboard, title: 'Dashboard operacional', desc: 'Visualiza ventas, inventario, producción y cobranza en tiempo real.', accent: '#3b82f6' },
  { icon: Zap, title: 'Automatización', desc: 'Workflows automáticos que eliminan tareas repetitivas y trabajan 24/7.', accent: '#8b5cf6' },
  { icon: Receipt, title: 'Ventas y cobranza', desc: 'Cotizaciones, pedidos, facturación y seguimiento de pagos en un solo lugar.', accent: '#ec4899' },
  { icon: Users, title: 'CRM ligero', desc: 'Gestiona clientes y prospectos sin la complejidad de Salesforce.', accent: '#06b6d4' },
  { icon: ClipboardList, title: 'Onboarding digital', desc: 'Formularios, checklists y procesos de alta — todo digital.', accent: '#10b981' },
  { icon: Plug, title: 'Integraciones', desc: 'Conecto WhatsApp, Gmail, Sheets, Stripe y tus herramientas actuales.', accent: '#f59e0b' },
]

function TiltCard({ children, accent }) {
  const handleTilt = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    e.currentTarget.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`
    e.currentTarget.style.borderColor = `${accent}40`
    e.currentTarget.style.boxShadow = `0 0 40px ${accent}15`
  }, [accent])

  const handleReset = useCallback((e) => {
    e.currentTarget.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0px)'
    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
    e.currentTarget.style.boxShadow = 'none'
  }, [])

  return (
    <div
      onMouseMove={handleTilt}
      onMouseLeave={handleReset}
      className="rounded-3xl border border-white/[0.06] bg-bg-card p-8 text-left transition-all duration-300"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  )
}

export default function Services() {
  return (
    <section id="servicios" className="relative bg-bg-secondary" style={{ paddingTop: 120, paddingBottom: 120 }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.06) 0%, transparent 60%)' }} />
      <div className="container-main text-center relative z-10">
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }} className="text-accent-blue text-[17px] font-semibold mb-4">
          Servicios
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.1 }} className="text-[40px] sm:text-[56px] font-bold tracking-[-0.04em] leading-[1.05] text-text-primary">
          Lo que construyo <span className="gradient-text">para ti.</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.15 }} className="mt-4 text-[18px] sm:text-[21px] text-text-secondary leading-[1.4] max-w-[600px] mx-auto">
          Cada solución se diseña a medida. Sin licencias, sin módulos que no usas.
        </motion.p>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {services.map((s) => (
            <motion.div key={s.title} variants={fadeUpSpring}>
              <TiltCard accent={s.accent}>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: `${s.accent}15`, border: `1px solid ${s.accent}30` }}>
                  <s.icon size={24} style={{ color: s.accent }} strokeWidth={1.5} />
                </div>
                <h3 className="text-[17px] font-semibold tracking-[-0.01em] mb-2 text-text-primary">{s.title}</h3>
                <p className="text-[15px] text-text-secondary leading-relaxed">{s.desc}</p>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
