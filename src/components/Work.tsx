import { useMemo, useState } from 'react'
import { projects, type ProjectCategory } from '../data/projects'
import ProjectCard from './ProjectCard'
import CaseStudyModal from './CaseStudyModal'
import { useReveal } from '../hooks/useReveal'

const CATEGORIES: ProjectCategory[] = ['Brand Identity', 'Print', 'Packaging', 'Digital']

interface WorkProps {
  activeSkillHighlight: string | null
}

const projectMatchesSkill = (project: typeof projects[0], skill: string | null): boolean => {
  if (!skill) return true
  const s = skill.toLowerCase()
  const category = project.category.toLowerCase()
  const tags = project.tags.map((t: string) => t.toLowerCase())

  if (s === 'identity') {
    return category === 'brand identity' || tags.includes('logo') || tags.includes('brand guidelines')
  }
  if (s === 'typography') {
    return tags.includes('typography') || tags.includes('editorial') || tags.includes('layout')
  }
  if (s === 'packaging') {
    return category === 'packaging' || tags.includes('packaging')
  }
  if (s === 'art direction') {
    return category === 'print' || category === 'brand identity' || tags.includes('posters')
  }
  if (s === 'figma') {
    return category === 'digital' || tags.includes('ui kit') || tags.includes('design system')
  }
  if (s === 'adobe cc') {
    return category === 'print' || category === 'packaging' || tags.includes('logo') || tags.includes('posters')
  }
  return false
}

export default function Work({ activeSkillHighlight }: WorkProps) {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All')
  const [openId, setOpenId] = useState<string | null>(null)
  const headingRef = useReveal<HTMLHeadingElement>()

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )
  const activeProject = projects.find((p) => p.id === openId) ?? null

  return (
    <section id="work" className="px-6 md:px-16 py-28 md:py-36 border-t border-white/10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div className="flex flex-col gap-2">
          <h2 ref={headingRef} className="reveal font-display uppercase text-4xl md:text-5xl tracking-tight">
            Selected Work
          </h2>
          <p className="font-mono text-[9px] text-white/40 tracking-widest max-w-sm mt-2 mb-4 uppercase leading-relaxed">
            A few of my projects to show you what I can do without affecting your judgement.
          </p>
          {activeSkillHighlight && (
            <p className="font-mono text-[9px] text-magenta animate-pulse tracking-wider">
              MATCHING SKILL: {activeSkillHighlight.toUpperCase()}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-1 font-mono text-xs tracking-wide">
          {(['All', ...CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full tracking-wider transition-all cursor-pointer font-bold border text-[10px] ${
                filter === cat
                  ? 'glass-panel text-white border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)]'
                  : 'border-white/10 text-white/50 hover:border-white/30 hover:bg-white/5 hover:text-white'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((project) => {
          const isDimmed = activeSkillHighlight ? !projectMatchesSkill(project, activeSkillHighlight) : false
          const isHighlighted = activeSkillHighlight ? projectMatchesSkill(project, activeSkillHighlight) : false

          return (
            <ProjectCard
              key={project.id}
              project={project}
              isDimmed={isDimmed}
              isHighlighted={isHighlighted}
              onOpen={() => setOpenId(project.id)}
            />
          )
        })}
      </div>

      {activeProject && <CaseStudyModal project={activeProject} onClose={() => setOpenId(null)} />}
    </section>
  )
}

