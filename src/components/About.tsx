import { useReveal } from '../hooks/useReveal'
import me from '../img/me.jpg'

const SKILLS = ['IDENTITY', 'TYPOGRAPHY', 'PACKAGING', 'ART DIRECTION', 'FIGMA', 'ADOBE CC']

interface AboutProps {
  activeSkillHighlight: string | null
  setActiveSkillHighlight: (skill: string | null) => void
}

export default function About({ activeSkillHighlight, setActiveSkillHighlight }: AboutProps) {
  const headingRef = useReveal<HTMLHeadingElement>()

  const handleSkillClick = (skill: string) => {
    if (activeSkillHighlight === skill) {
      setActiveSkillHighlight(null)
    } else {
      setActiveSkillHighlight(skill)
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="about" className="px-6 md:px-16 py-28 md:py-36 grid md:grid-cols-[1fr_1.3fr] gap-16 border-t border-ink/5">
      {/* Modern minimalist layout sketch monogram */}
      <div className="aspect-square bg-ink/5 border border-ink/10 flex items-center justify-center p-8 relative overflow-hidden group select-none">
        <img src={me} alt="" className='rounded-lg' />
      </div>

      <div className="flex flex-col justify-center">
        <h2 ref={headingRef} className="reveal font-display uppercase text-4xl md:text-5xl mb-6 tracking-tight">
          About
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-ink/80 mb-6 max-w-xl">
          I'm a graphic designer and fullstack developer based in Harare, working across brand identity, print, and digital
          systems. I like briefs with a real constraint a material, a budget, a rule I have to
          design around rather than ignore.
        </p>

        <p className="font-mono text-[9px] text-ink/40 mb-3 uppercase tracking-wider">
          * Click a skill to cross-reference matching projects:
        </p>

        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {SKILLS.map((skill) => {
            const isHighlighted = activeSkillHighlight === skill
            return (
              <button
                key={skill}
                onClick={() => handleSkillClick(skill)}
                className={`px-3.5 py-2 tracking-wider transition-all cursor-pointer font-bold border text-[10px] ${isHighlighted
                  ? 'bg-ink text-paper border-ink shadow-sm'
                  : 'border-ink/10 text-ink/75 hover:border-ink/30 hover:bg-ink/5'
                  }`}
              >
                {skill}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}


