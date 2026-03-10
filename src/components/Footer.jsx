const sections = [
  { title: 'Navegar', links: [['Casos', '#casos'], ['Servicios', '#servicios'], ['Precios', '#precios']] },
  { title: 'Más', links: [['Testimonios', '#testimonios'], ['Sobre mí', '#sobre-mi'], ['Contacto', '#agendar']] },
]

export default function Footer() {
  return (
    <footer className="bg-bg-secondary" style={{ paddingTop: 40, paddingBottom: 24 }}>
      <div className="container-main">
        <div className="glow-divider mb-10" />
        <div className="flex flex-col sm:flex-row items-start justify-between gap-8">
          <div>
            <span className="text-[14px] font-bold text-text-primary">pedro<span className="gradient-text-animated">.</span></span>
            <p className="mt-2 text-[12px] text-text-muted max-w-[240px]">Sistemas operativos a medida para pymes.</p>
          </div>
          <div className="flex gap-12">
            {sections.map(section => (
              <div key={section.title}>
                <p className="text-[11px] font-semibold text-text-muted mb-3 uppercase tracking-wider">{section.title}</p>
                <nav className="flex flex-col gap-2">
                  {section.links.map(([label, href]) => (
                    <a key={label} href={href} className="text-[13px] text-white/40 hover:text-white transition-colors">{label}</a>
                  ))}
                </nav>
              </div>
            ))}
          </div>
        </div>
        <div className="glow-divider mt-10 mb-6" />
        <span className="text-[11px] text-white/20">Copyright &copy; {new Date().getFullYear()} Pedro Pablo González. Todos los derechos reservados.</span>
      </div>
    </footer>
  )
}
