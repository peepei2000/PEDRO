import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'

const rows = [
  ['Costo inicial', 'Desde $500 USD', '$50k – $500k+'],
  ['Implementación', '2–4 semanas', '6–18 meses'],
  ['Personalización', '100% a medida', 'Módulos genéricos'],
  ['Licencias mensuales', '$0', '$200–$5k/user/mes'],
  ['Capacitación', '1 sesión', 'Semanas de training'],
  ['Soporte', 'Directo conmigo', 'Tickets genéricos'],
]

export default function Comparison() {
  return (
    <section className="bg-bg-secondary" style={{ paddingTop: 120, paddingBottom: 120 }}>
      <div className="container-main text-center">
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }} className="text-accent-blue text-[17px] font-semibold mb-4">Comparación</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.1 }} className="text-[40px] sm:text-[56px] font-bold tracking-[-0.04em] leading-[1.05] text-text-primary">
          Yo vs ERP <span className="gradient-text">tradicional.</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, delay: 0.15 }} className="mt-4 text-[18px] sm:text-[21px] text-text-secondary leading-[1.4] max-w-[500px] mx-auto mb-16">
          La comparación habla por sí sola.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay: 0.2 }} className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr>
                  <th className="text-left px-8 py-5 text-[13px] font-semibold text-text-muted w-[200px]" />
                  <th className="text-left px-8 py-5">
                    <span className="text-[15px] font-bold text-text-primary">Pedro Pablo González</span>
                    <div className="mt-1 h-[2px] w-20 rounded-full" style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }} />
                  </th>
                  <th className="text-left px-8 py-5">
                    <span className="text-[15px] font-semibold text-text-muted">ERP Tradicional</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([feat, me, erp], i) => (
                  <motion.tr key={feat} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }} className="border-t border-white/[0.04] transition-colors hover:bg-white/[0.02]">
                    <td className="px-8 py-5 text-[15px] text-text-secondary font-medium">{feat}</td>
                    <td className="px-8 py-5">
                      <span className="inline-flex items-center gap-3 text-[15px] font-semibold text-text-primary">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full" style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}>
                          <Check size={13} className="text-white" strokeWidth={3} />
                        </span>
                        {me}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="inline-flex items-center gap-3 text-[15px] text-text-muted">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.04]">
                          <X size={13} className="text-text-muted" strokeWidth={3} />
                        </span>
                        {erp}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
