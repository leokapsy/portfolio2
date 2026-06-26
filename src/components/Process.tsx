import { useReveal } from '../hooks/useReveal'

const STEPS = [
  { label: 'RESEARCH', detail: 'Audit the brief, the target audience, and current competitor landscapes.' },
  { label: 'CONCEPT', detail: 'Develop diverse layout structures, type scales, and graphic directions.' },
  { label: 'DESIGN', detail: 'Build robust visual systems with repeatable design logic and clear guidelines.' },
  { label: 'REFINE', detail: 'Pressure-test across physical mockups and digital devices prior to production.' },
]

export default function Process() {
  const headingRef = useReveal<HTMLHeadingElement>()

  return (
    <section id="process" className="px-6 md:px-16 py-28 md:py-36 border-t border-white/10">
      <h2 ref={headingRef} className="reveal font-display uppercase text-4xl md:text-5xl mb-16 tracking-tight text-white/90">
        How I Work
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {STEPS.map((step, i) => (
          <div
            key={step.label}
            className="glass-panel glow-edge glow-shadow rounded-2xl p-6 flex flex-col justify-between aspect-square group transition-all duration-300"
          >
            <span className="font-mono text-xs text-white/30">{String(i + 1).padStart(2, '0')}</span>
            <div className="mt-8">
              <h3 className="font-display uppercase text-xl md:text-2xl mb-3 tracking-tight text-white/80 group-hover:text-cyan transition-colors">
                {step.label}
              </h3>
              <p className="text-sm text-white/50 leading-relaxed font-body">
                {step.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

