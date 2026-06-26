import { useEffect, useState, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'

const SKILLS_DATA = [
  { name: 'UI/UX Design', percentage: 75, color: 'from-cyan to-blue-500' },
  { name: 'Brand Identity', percentage: 85, color: 'from-magenta to-pink-500' },
  { name: 'React & Frontend', percentage: 65, color: 'from-yellow to-amber-500' },
  { name: 'Typography & Layout', percentage: 80, color: 'from-cyan to-teal-500' },
  { name: 'Motion Graphics', percentage: 70, color: 'from-magenta to-purple-500' },
  { name: 'Backend ', percentage: 95, color: 'from-yellow to-orange-500' },
  { name: 'DevOps', percentage: 90, color: 'from-yellow to-orange-500' },
]
function ProgressBar({ name, percentage, color }: { name: string; percentage: number; color: string }) {
  const [width, setWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Add a tiny delay for a cascading effect if desired, but immediate is fine too
          setTimeout(() => setWidth(percentage), 100)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [percentage])

  return (
    <div className="flex flex-col gap-3 group" ref={ref}>
      <div className="flex justify-between items-end">
        <span className="font-display tracking-widest uppercase text-sm md:text-base text-white/80 group-hover:text-white transition-colors">
          {name}
        </span>
        <span className="font-mono text-xs text-white/40">{percentage}%</span>
      </div>
      {/* Container with a subtle glow border on hover */}
      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 relative glass-panel">
        <div
          className={`absolute top-0 left-0 h-full rounded-full bg-gradient-to-r ${color} transition-all duration-[1500ms] ease-out`}
          style={{ width: `${width}%` }}
        />
        {/* Glow effect overlay inside the bar */}
        <div
          className={`absolute top-0 left-0 h-full rounded-full bg-gradient-to-r ${color} blur-sm opacity-50 transition-all duration-[1500ms] ease-out`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const headingRef = useReveal<HTMLHeadingElement>()

  return (
    <section id="skills" className="px-6 md:px-16 py-28 md:py-36 border-t border-white/10 relative z-10">
      <div className="flex flex-col gap-2 mb-16">
        <h2 ref={headingRef} className="reveal font-display uppercase text-4xl md:text-5xl tracking-tight text-white/90">
          Expertise
        </h2>
        <p className="font-mono text-[9px] text-white/40 tracking-wider uppercase">
          CORE CAPABILITIES &middot; PROFICIENCY LEVELS
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        {SKILLS_DATA.map((skill) => (
          <ProgressBar key={skill.name} {...skill} />
        ))}
      </div>
    </section>
  )
}
