import { motion } from 'framer-motion'
import { staggerContainer, fadeUpSpring } from '../hooks/useAnimations'

const testimonials = [
  {
    quote: 'En dos semanas teníamos un sistema que reemplazó 5 hojas de Excel. Mi equipo lo adoptó desde el día uno.',
    name: 'Carlos M.',
    role: 'Director de Operaciones',
    industry: 'Manufactura',
  },
  {
    quote: 'Pedro entendió nuestro negocio en la primera llamada. El sistema se pagó solo en el primer mes.',
    name: 'Ana R.',
    role: 'Fundadora',
    industry: 'E-commerce',
  },
  {
    quote: 'Llevábamos 8 meses evaluando ERPs. Pedro nos entregó algo mejor en 3 semanas y por una fracción del costo.',
    name: 'Miguel T.',
    role: 'Gerente General',
    industry: 'Logística',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonios" className="relative bg-bg-secondary overflow-hidden" style={{ paddingTop: 120, paddingBottom: 120 }}>
      <div className="glow-divider" />
      <div className="container-main text-center relative z-10" style={{ paddingTop: 80 }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-accent-blue text-[15px] font-semibold mb-4"
        >
          Testimonios
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-[40px] sm:text-[56px] font-bold tracking-[-0.04em] leading-[1.05] text-text-primary"
        >
          Lo que dicen mis <span className="gradient-text-animated">clientes.</span>
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div key={t.name} variants={fadeUpSpring}>
              <div className="glass-card p-8 text-left h-full flex flex-col hover:border-white/[0.12] transition-all duration-300">
                {/* Gradient top accent */}
                <div className="h-[2px] -mx-8 -mt-8 mb-6 rounded-t-2xl" style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)' }} />

                {/* Quote mark */}
                <span className="text-[48px] leading-none gradient-text font-serif">"</span>

                <p className="text-[16px] text-text-secondary leading-relaxed mt-2 mb-6 flex-1 italic">
                  {t.quote}
                </p>

                <div className="h-px w-full mb-4" style={{ background: 'rgba(255,255,255,0.06)' }} />
                <div>
                  <p className="text-[15px] font-semibold text-text-primary">{t.name}</p>
                  <p className="text-[13px] text-text-muted">{t.role} · {t.industry}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
