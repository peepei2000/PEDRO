import { motion } from 'framer-motion'
import { Search, FileText, Hammer, Rocket } from 'lucide-react'

const steps = [
  { icon: Search, n: '01', title: 'Diagnóstico', desc: 'Analizo tu operación actual e identifico cuellos de botella.' },
  { icon: FileText, n: '02', title: 'Propuesta', desc: 'Diseño la solución con alcance, timeline y precio fijo.' },
  { icon: Hammer, n: '03', title: 'Build', desc: 'Construyo con iteraciones semanales y tu feedback constante.' },
  { icon: Rocket, n: '04', title: 'Entrega', desc: 'Despliegue, capacitación a tu equipo y acompañamiento.' },
]

export default function Process() {
  return (
    <section id="proceso" className="relative bg-bg-primary overflow-hidden" style={{ paddingTop: 120, paddingBottom: 120 }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.04) 0%, rgba(139,92,246,0.04) 100%)' }} />
      <div className="glow-divider" />
      <div className="container-main text-center relative z-10" style={{ paddingTop: 120 }}>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }} className="text-accent-blue text-[17px] font-semibold mb-4">
          Proceso
        </motion.p>
        <motion.h2 initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.1 }} className="text-[40px] sm:text-[56px] font-bold tracking-[-0.04em] leading-[1.05] text-text-primary">
          De llamada a sistema <br className="hidden sm:block" /><span className="gradient-text">en 2 semanas.</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.15 }} className="mt-4 text-[18px] sm:text-[21px] text-text-secondary leading-[1.4] max-w-[600px] mx-auto">
          Un proceso claro con precio fijo y entregables definidos desde el día uno.
        </motion.p>

        <div className="mt-20 relative">
          {/* SVG connecting line */}
          <motion.svg className="absolute top-10 left-0 w-full hidden lg:block" height="4" preserveAspectRatio="none" viewBox="0 0 100 4">
            <defs>
              <linearGradient id="timeline-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            <motion.line x1="12.5" y1="2" x2="87.5" y2="2" stroke="url(#timeline-grad)" strokeWidth="1" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }} />
          </motion.svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <motion.div key={s.n} initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }} className="text-center">
                <motion.div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))', border: '2px solid rgba(139,92,246,0.2)', boxShadow: '0 0 30px rgba(139,92,246,0.1)' }} whileInView={{ scale: [0.8, 1.05, 1] }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 + i * 0.2 }}>
                  <s.icon size={28} className="text-accent-blue" strokeWidth={1.5} />
                </motion.div>
                <span className="text-[12px] font-mono gradient-text tracking-widest">{s.n}</span>
                <h3 className="text-[19px] font-semibold tracking-[-0.01em] mt-2 mb-3 text-text-primary">{s.title}</h3>
                <p className="text-[15px] text-text-secondary leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
