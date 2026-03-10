import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { staggerContainer, fadeUpSpring } from '../hooks/useAnimations'

const plans = [
  { name: 'Starter', price: '$500', unit: 'USD', desc: 'Ideal para resolver un dolor puntual.', features: ['1 sistema o dashboard', 'Hasta 3 integraciones', 'Entrega en 2 semanas', '1 ronda de revisiones', 'Soporte 30 días post-entrega'], cta: 'Empezar', featured: false },
  { name: 'Growth', price: '$1,500', unit: 'USD', desc: 'Para digitalizar tu operación core.', features: ['Hasta 3 sistemas integrados', 'Integraciones ilimitadas', 'Dashboard con KPIs en tiempo real', 'Automatizaciones incluidas', 'Entrega en 3–4 semanas', 'Soporte 60 días post-entrega'], cta: 'Empezar', featured: true },
  { name: 'Enterprise', price: 'Custom', unit: '', desc: 'Para operaciones complejas que necesitan todo.', features: ['Sistemas ilimitados', 'Arquitectura a medida', 'Migración de datos existentes', 'Capacitación a tu equipo', 'SLA de soporte dedicado', 'Acompañamiento continuo'], cta: 'Contactar', featured: false },
]

export default function Pricing() {
  return (
    <section id="precios" className="relative bg-bg-primary" style={{ paddingTop: 120, paddingBottom: 120 }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center top, rgba(139,92,246,0.06) 0%, transparent 50%)' }} />
      <div className="glow-divider" />
      <div className="container-main text-center relative z-10" style={{ paddingTop: 120 }}>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }} className="text-accent-blue text-[17px] font-semibold mb-4">Precios</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.1 }} className="text-[40px] sm:text-[56px] font-bold tracking-[-0.04em] leading-[1.05] text-text-primary">
          Simples y <span className="gradient-text">transparentes.</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.15 }} className="mt-4 text-[18px] sm:text-[21px] text-text-secondary leading-[1.4] max-w-[500px] mx-auto">
          Pagas una vez. El sistema es tuyo. Sin suscripciones ni licencias.
        </motion.p>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-[960px] mx-auto text-left">
          {plans.map((plan) => (
            <motion.div key={plan.name} variants={fadeUpSpring}>
              {plan.featured ? (
                <div className="rotating-border lg:scale-[1.05] relative z-10">
                  <div className="inner flex flex-col" style={{ padding: '40px 32px' }}>
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-5 py-1.5 text-[12px] font-bold text-white whitespace-nowrap" style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', boxShadow: '0 4px 20px rgba(99,102,241,0.4)' }}>Más popular</span>
                    <PlanContent plan={plan} />
                  </div>
                </div>
              ) : (
                <div className="rounded-3xl border border-white/[0.06] bg-bg-card hover:border-white/[0.12] transition-all duration-300 flex flex-col" style={{ padding: '40px 32px' }}>
                  <PlanContent plan={plan} />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function PlanContent({ plan }) {
  return (
    <>
      <p className="text-[13px] font-semibold tracking-wide text-text-muted">{plan.name}</p>
      <div className="mt-4 flex items-baseline">
        <span className={`text-[48px] font-bold tracking-[-0.04em] leading-none ${plan.featured ? 'gradient-text-animated' : 'text-text-primary'}`}>{plan.price}</span>
        {plan.unit && <span className="text-[17px] ml-2 text-text-muted">{plan.unit}</span>}
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">{plan.desc}</p>
      <div className="my-6 h-px bg-white/[0.06]" />
      <ul className="flex-1 space-y-3.5">
        {plan.features.map(f => (
          <li key={f} className="flex items-start gap-3 text-[15px] leading-snug">
            <span className="flex h-5 w-5 items-center justify-center rounded-full shrink-0 mt-0.5" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))' }}>
              <Check size={12} className="text-accent-blue" strokeWidth={3} />
            </span>
            <span className="text-text-secondary">{f}</span>
          </li>
        ))}
      </ul>
      <motion.a href="#agendar" className={`group mt-8 flex items-center justify-center gap-2 rounded-full py-3.5 text-[15px] font-semibold transition-all duration-300 ${plan.featured ? 'text-white hover:shadow-[0_0_30px_rgba(99,102,241,0.4)]' : 'text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]'}`} style={{ background: plan.featured ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)' : 'rgba(255,255,255,0.06)', border: plan.featured ? 'none' : '1px solid rgba(255,255,255,0.1)' }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        {plan.cta}
        <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
      </motion.a>
    </>
  )
}
