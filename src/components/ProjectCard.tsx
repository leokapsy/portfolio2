import type { Project } from '../data/projects'

const ACCENT_TEXT: Record<Project['accent'], string> = {
  cyan: 'text-cyan',
  magenta: 'text-magenta',
  yellow: 'text-yellow',
}

const ACCENT_BORDER: Record<Project['accent'], string> = {
  cyan: 'border-cyan shadow-[0_4px_20px_rgba(2,132,199,0.08)] scale-[1.01]',
  magenta: 'border-magenta shadow-[0_4px_20px_rgba(225,29,72,0.08)] scale-[1.01]',
  yellow: 'border-yellow shadow-[0_4px_20px_rgba(217,119,6,0.08)] scale-[1.01]',
}

interface ProjectCardProps {
  project: Project
  onOpen: () => void
  isDimmed?: boolean
  isHighlighted?: boolean
}

export default function ProjectCard({
  project,
  onOpen,
  isDimmed = false,
  isHighlighted = false,
}: ProjectCardProps) {
  // Select vector pattern based on category
  const renderPattern = () => {
    switch (project.category) {
      case 'Brand Identity':
        return (
          <svg className="w-full h-24 text-ink/10 opacity-70 group-hover:text-ink/20 group-hover:opacity-100 transition-all my-6" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="0.35">
            <circle cx="50" cy="20" r="14" />
            <line x1="20" y1="20" x2="80" y2="20" strokeDasharray="1,2" />
            <line x1="50" y1="5" x2="50" y2="35" strokeDasharray="1,2" />
            <rect x="38" y="8" width="24" height="24" strokeDasharray="1,3" />
            <path d="M50 8 L62 20 L50 32 L38 20 Z" />
          </svg>
        )
      case 'Print':
        return (
          <svg className="w-full h-24 text-ink/10 opacity-70 group-hover:text-ink/20 group-hover:opacity-100 transition-all my-6" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="0.35">
            <circle cx="45" cy="17" r="8" stroke="var(--color-cyan)" strokeWidth="0.5" className="mix-blend-multiply" />
            <circle cx="55" cy="17" r="8" stroke="var(--color-magenta)" strokeWidth="0.5" className="mix-blend-multiply" />
            <circle cx="50" cy="23" r="8" stroke="var(--color-yellow)" strokeWidth="0.5" className="mix-blend-multiply" />
            <circle cx="50" cy="19" r="1.5" fill="currentColor" />
            <path d="M50 2 L50 38 M10 20 L90 20" strokeDasharray="1,1" />
          </svg>
        )
      case 'Packaging':
        return (
          <svg className="w-full h-24 text-ink/10 opacity-70 group-hover:text-ink/20 group-hover:opacity-100 transition-all my-6" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="0.35">
            <rect x="20" y="8" width="60" height="24" />
            <line x1="35" y1="8" x2="35" y2="32" strokeDasharray="1.5,1.5" />
            <line x1="65" y1="8" x2="65" y2="32" strokeDasharray="1.5,1.5" />
            <line x1="50" y1="8" x2="50" y2="32" strokeDasharray="1.5,1.5" />
            <path d="M20 8 L27 4 L35 4 L35 8 M65 8 L65 4 L73 4 L80 8" />
            <path d="M20 32 L27 36 L35 36 L35 32 M65 32 L65 36 L73 36 L80 32" />
          </svg>
        )
      case 'Digital':
        return (
          <svg className="w-full h-24 text-ink/10 opacity-70 group-hover:text-ink/20 group-hover:opacity-100 transition-all my-6" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="0.35">
            <rect x="15" y="6" width="70" height="28" rx="1.5" />
            <line x1="15" y1="12" x2="85" y2="12" />
            <circle cx="19" cy="9" r="0.75" fill="currentColor" />
            <circle cx="22" cy="9" r="0.75" fill="currentColor" />
            <circle cx="25" cy="9" r="0.75" fill="currentColor" />
            <rect x="20" y="16" width="16" height="14" strokeDasharray="1,1" strokeWidth="0.25" />
            <rect x="42" y="16" width="38" height="2" fill="currentColor" className="opacity-10" />
            <rect x="42" y="21" width="38" height="1.5" fill="currentColor" className="opacity-10" />
            <rect x="42" y="25" width="22" height="1.5" fill="currentColor" className="opacity-10" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <button
      onClick={onOpen}
      data-project-id={project.id}
      className={`group relative text-left p-7 aspect-[4/5] flex flex-col justify-between overflow-hidden transition-all duration-500 cursor-pointer rounded-2xl glass-panel glow-edge glow-shadow ${
        isHighlighted
          ? `is-highlighted scale-[1.02] ${ACCENT_BORDER[project.accent]}`
          : isDimmed
          ? 'opacity-30 scale-[0.98] blur-[1px] pointer-events-none'
          : 'hover:-translate-y-2'
      }`}
    >
      <div className="flex justify-between items-center w-full relative z-10">
        <span className="font-mono text-[10px] text-ink/35 tracking-wider">{project.index}</span>
        {isHighlighted && (
          <span className={`flex items-center gap-1.5 font-mono text-[9px] font-bold ${ACCENT_TEXT[project.accent]}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping"></span>
            MATCHED
          </span>
        )}
      </div>

      {/* Render thumbnail if available, else fallback to pattern */}
      {project.thumbnail ? (
        <div className="w-full flex-1 my-6 rounded-xl overflow-hidden border border-white/5 opacity-90 group-hover:opacity-100 transition-all duration-500 relative z-10">
          <img 
            src={project.thumbnail} 
            alt={project.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      ) : (
        renderPattern()
      )}

      <div className="relative z-10 mt-auto">
        <p className="font-mono text-[9px] tracking-[0.25em] text-ink/40 mb-2">
          {project.category.toUpperCase()} &middot; {project.year}
        </p>
        <h3 className="font-display uppercase text-xl md:text-2xl leading-snug tracking-tight group-hover:text-magenta transition-colors">
          {project.title}
        </h3>
      </div>
    </button>
  )
}


