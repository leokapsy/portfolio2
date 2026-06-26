import { useState, useEffect } from 'react'
import me from './img/me.jpg'
import Hero from './components/Hero'
import Work from './components/Work'
import Process from './components/Process'
import About from './components/About'
import Skills from './components/Skills'
import Tools from './components/Tools'
import Contact from './components/Contact'

export default function App() {
  const [activeSkillHighlight, setActiveSkillHighlight] = useState<string | null>(null)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => {
        setScrollY(window.scrollY)
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative text-ink font-body min-h-screen transition-all duration-300">
      {/* Global Animated Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-paper">
        <img 
          src={me} 
          alt="" 
          className="w-full h-[120%] object-cover opacity-20 mix-blend-luminosity grayscale origin-top"
          style={{ 
            transform: `translateY(${-scrollY * 0.15}px) scale(${1 + scrollY * 0.0005})` 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/40 via-paper/80 to-paper/95"></div>
      </div>

      <main className="relative z-10 transition-all duration-300">
        <div>
          <Hero />
        </div>

        <div>
          <Work activeSkillHighlight={activeSkillHighlight} />
        </div>

        <div>
          <Process />
        </div>

        <div>
          <About
            activeSkillHighlight={activeSkillHighlight}
            setActiveSkillHighlight={setActiveSkillHighlight}
          />
        </div>

        <div>
          <Skills />
        </div>

        <div>
          <Tools />
        </div>

        <div>
          <Contact />
        </div>
      </main>
    </div>
  )
}
