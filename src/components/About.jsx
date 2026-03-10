import { motion } from 'framer-motion'
import { useCountUp } from '../hooks/useAnimations'

const stats = [
  { value: '12', suffix: '+', label: 'Sistemas entregados' },
  { value: '2', suffix: ' sem', label: 'Entrega promedio', static: true },
  { value: '500', suffix: 'K+', label: 'USD ahorrados a clientes' },
]

function StatCard({ stat, index }) {
  const { count, ref } = useCountUp(stat.value, 2000)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="text-center rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 sm:p-8 relative overflow-hidden"
    >
      <div className="absolute top-0 left-4 right-4 h-[2px] rounded-full" style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)' }} />
      <span className="block text-[36px] sm:text-[48px] font-bold gradient-text-animated tracking-[-0.03em] leading-none">
        {stat.static ? `~${stat.value}${stat.suffix}` : `${count}${stat.suffix}`}
      </span>
      <span className="block mt-3 text-[13px] sm:text-[14px] text-text-muted">{stat.label}</span>
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="sobre-mi" className="relative bg-bg-secondary" style={{ paddingTop: 120, paddingBottom: 120 }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.05) 0%, transparent 50%)' }} />
      <div className="container-main relative z-10">
        {/* Two-column: photo + text */}
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex justify-center"
          >
            <div className="relative w-[220px] sm:w-[260px]">
              <div className="rotating-border" style={{ borderRadius: '24px' }}>
                <div className="inner overflow-hidden" style={{ borderRadius: '22px', maxHeight: '320px' }}>
                  <img
                    src="/pedro.jpg"
                    alt="Pedro Pablo González"
                    className="w-full h-full object-cover object-top block"
                    style={{ filter: 'brightness(0.95) contrast(1.05)' }}
                  />
                </div>
              </div>
              {/* Glow behind photo */}
              <div className="absolute -inset-4 -z-10 rounded-3xl opacity-20 blur-[40px]" style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)' }} />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-center lg:text-left"
          >
            <p className="text-accent-blue text-[15px] font-semibold mb-3">Sobre mí</p>
            <h2 className="text-[36px] sm:text-[48px] font-bold tracking-[-0.04em] leading-[1.05] mb-6">
              <span className="gradient-text-animated">Pedro Pablo González.</span>
            </h2>
            <div className="space-y-4 text-[16px] sm:text-[18px] text-text-secondary leading-[1.5]">
              <p>Consultor de operaciones especializado en digitalizar pymes sin la complejidad ni el costo de un ERP tradicional.</p>
              <p>He trabajado con empresas de manufactura, retail, servicios y logística construyendo sistemas que realmente se usan.</p>
              <p className="text-text-primary font-semibold">Mi enfoque: entender tu operación, diseñar algo simple, construirlo rápido y entregarlo funcionando.</p>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[700px] mx-auto">
          {stats.map((s, i) => <StatCard key={s.label} stat={s} index={i} />)}
        </div>
      </div>
    </section>
  )
}
