import { motion } from 'framer-motion'
import { Factory, ShoppingBag, Truck } from 'lucide-react'
import GlowCard from './ui/GlowCard'
import { staggerContainer, fadeUpSpring } from '../hooks/useAnimations'

const cases = [
  {
    icon: Factory,
    color: '#3b82f6',
    industry: 'Manufactura',
    challenge: 'Planeación de producción en Excel con errores frecuentes y desperdicio de material.',
    solution: 'Sistema de inventario + planeación de producción conectado a ventas y compras.',
    results: [
      { metric: '40%', label: 'menos desperdicio' },
      { metric: '3hrs', label: 'ahorradas al día' },
      { metric: '2 sem', label: 'de implementación' },
    ],
  },
  {
    icon: ShoppingBag,
    color: '#8b5cf6',
    industry: 'Retail / E-commerce',
    challenge: 'Inventario desconectado entre tienda física, bodega y tienda online. Ventas perdidas por faltantes.',
    solution: 'Dashboard unificado de inventario multicanal con alertas automáticas de reabastecimiento.',
    results: [
      { metric: '60%', label: 'menos faltantes' },
      { metric: '$8K', label: 'recuperados/mes' },
      { metric: '10 días', label: 'de implementación' },
    ],
  },
  {
    icon: Truck,
    color: '#ec4899',
    industry: 'Logística y Distribución',
    challenge: 'Rutas, entregas y cobranza gestionadas en WhatsApp y papel. Sin visibilidad de estatus.',
    solution: 'Sistema de seguimiento de entregas + cobranza automática con notificaciones al cliente.',
    results: [
      { metric: '25%', label: 'más entregas/día' },
      { metric: '90%', label: 'cobranza a tiempo' },
      { metric: '3 sem', label: 'de implementación' },
    ],
  },
]

export default function Cases() {
  return (
    <section id="casos" className="relative bg-bg-secondary overflow-hidden" style={{ paddingTop: 120, paddingBottom: 120 }}>
      <div className="glow-divider" />
      <div className="container-main text-center relative z-10" style={{ paddingTop: 80 }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-accent-blue text-[15px] font-semibold mb-4"
        >
          Resultados reales
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-[40px] sm:text-[56px] font-bold tracking-[-0.04em] leading-[1.05] text-text-primary"
        >
          Casos de <span className="gradient-text-animated">éxito.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 text-[18px] sm:text-[20px] text-text-secondary leading-[1.4] max-w-[550px] mx-auto"
        >
          Proyectos reales con resultados medibles. Sin nombres por confidencialidad.
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {cases.map((c) => (
            <motion.div key={c.industry} variants={fadeUpSpring}>
              <GlowCard glowColor={c.color} className="p-8 text-left h-full flex flex-col">
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-full"
                  style={{ background: `${c.color}15`, border: `1px solid ${c.color}30` }}
                >
                  <c.icon size={22} style={{ color: c.color }} strokeWidth={1.5} />
                </div>
                <h3 className="text-[18px] font-bold tracking-[-0.01em] mb-4 text-text-primary">{c.industry}</h3>

                <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-1">Desafío</p>
                <p className="text-[14px] text-text-secondary leading-relaxed mb-4">{c.challenge}</p>

                <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-1">Solución</p>
                <p className="text-[14px] text-text-secondary leading-relaxed mb-6">{c.solution}</p>

                <div className="mt-auto">
                  <div className="h-px w-full mb-5" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)' }} />
                  <div className="flex justify-between">
                    {c.results.map((r) => (
                      <div key={r.label} className="text-center">
                        <p className="text-[22px] font-bold gradient-text-animated">{r.metric}</p>
                        <p className="text-[11px] text-text-muted mt-1">{r.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
