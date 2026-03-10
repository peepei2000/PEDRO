import { motion } from 'framer-motion'
import { ShieldCheck, RefreshCw, Headphones } from 'lucide-react'

const guarantees = [
  {
    icon: ShieldCheck,
    title: 'Soporte post-entrega incluido',
    desc: 'Cada proyecto incluye soporte gratuito después de la entrega. Si algo falla o necesita ajustes, lo resuelvo sin costo adicional.',
    color: '#10b981',
  },
  {
    icon: RefreshCw,
    title: 'Ajustes hasta que funcione',
    desc: 'No doy por terminado un proyecto hasta que el sistema funcione en tu operación real, con tu equipo usándolo.',
    color: '#3b82f6',
  },
  {
    icon: Headphones,
    title: 'Acceso directo conmigo',
    desc: 'Nada de tickets ni chatbots. Te comunicas directo conmigo por WhatsApp o correo. Respuesta en menos de 24 horas.',
    color: '#8b5cf6',
  },
]

export default function Guarantee() {
  return (
    <section className="relative bg-bg-primary overflow-hidden" style={{ paddingTop: 100, paddingBottom: 100 }}>
      {/* Subtle green-tinted glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(16,185,129,0.04) 0%, transparent 60%)' }} />

      <div className="container-main relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-6" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <ShieldCheck size={16} className="text-accent-emerald" />
            <span className="text-[13px] font-semibold text-accent-emerald">Garantía incluida</span>
          </div>
          <h2 className="text-[36px] sm:text-[48px] font-bold tracking-[-0.04em] leading-[1.1] text-text-primary">
            Tu inversión está{' '}
            <span style={{ color: '#10b981' }}>protegida.</span>
          </h2>
          <p className="mt-4 text-[17px] sm:text-[19px] text-text-secondary max-w-[520px] mx-auto leading-[1.5]">
            No estás contratando un proveedor. Estás contratando a alguien que se compromete con tu resultado.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[960px] mx-auto">
          {guarantees.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card p-7 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-6 right-6 h-[2px] rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${g.color}60, transparent)` }} />
              <div
                className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full"
                style={{ background: `${g.color}12`, border: `1px solid ${g.color}25` }}
              >
                <g.icon size={24} style={{ color: g.color }} strokeWidth={1.5} />
              </div>
              <h3 className="text-[16px] font-bold text-text-primary mb-3">{g.title}</h3>
              <p className="text-[14px] text-text-secondary leading-relaxed">{g.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
