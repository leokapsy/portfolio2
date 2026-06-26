import { useEffect, useRef } from 'react'
import type { Project } from '../data/projects'

const ACCENT_BG: Record<Project['accent'], string> = {
  cyan: 'bg-cyan',
  magenta: 'bg-magenta',
  yellow: 'bg-yellow',
}

export default function CaseStudyModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md transition-all duration-300"
      onClick={onClose}
    >
      <div
        className="relative glass-panel glow-edge max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl p-6 md:p-10 rounded-3xl animate-in fade-in zoom-in-95 duration-255"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`absolute top-0 left-0 h-1 w-full ${ACCENT_BG[project.accent]}`} aria-hidden="true" />
        
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute top-5 right-5 font-mono text-[10px] tracking-wider border border-white/20 px-2.5 py-1 hover:bg-white/10 hover:text-white text-white/60 transition-all cursor-pointer rounded-lg"
        >
          CLOSE [ESC]
        </button>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-12 mt-4">
          {/* Metadata Column */}
          <div className="flex flex-col border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-8 font-mono text-xs">
            <span className="text-[10px] text-white/35 tracking-wider mb-6">{project.index} &middot; {project.category.toUpperCase()}</span>
            
            <div className="space-y-4 text-[11px]">
              <div>
                <span className="text-white/40 block mb-1">CLIENT</span>
                <span className="font-bold text-white/80">{project.client}</span>
              </div>
              <div>
                <span className="text-white/40 block mb-1">YEAR</span>
                <span className="font-bold text-white/80">{project.year}</span>
              </div>
              <div>
                <span className="text-white/40 block mb-1">ACCENT</span>
                <span className="font-bold uppercase flex items-center gap-1.5 text-white/80">
                  <span className={`w-2 h-2 rounded-full ${ACCENT_BG[project.accent]}`}></span>
                  {project.accent}
                </span>
              </div>
            </div>

            <div className="mt-8">
              <span className="text-white/40 block mb-2 text-[10px]">TAGS</span>
              <div className="flex flex-wrap gap-1">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-[9px] tracking-wider border border-white/15 px-2 py-0.5 text-white/70 rounded-md bg-white/5">
                    {tag.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Description Column */}
          <div className="flex flex-col justify-center">
            <h3 className="font-display uppercase text-3xl md:text-4xl mb-4 leading-tight tracking-tight text-white">
              {project.title}
            </h3>
            <p className="text-base leading-relaxed text-white/70 font-body mb-6">
              {project.description}
            </p>
            
            {/* Elegant preview container */}
            <div className="bg-white/5 border border-white/10 flex flex-col justify-center items-center aspect-[16/9] select-none rounded-xl overflow-hidden">
              {project.thumbnail ? (
                <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <>
                  <svg viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="0.35" className="w-24 text-white/20 mb-3">
                    <rect x="10" y="5" width="80" height="30" strokeDasharray="1,1" />
                    <path d="M10 5 L50 20 L90 5 M10 35 L50 20 L90 35" />
                  </svg>
                  <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase">[ PREVIEW ]</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

