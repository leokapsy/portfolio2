const NAME = 'LEO'
const ROLE = 'GRAPHIC DESIGNER& FULLSTACK DEVELOPER'

export default function Hero() {
  return (
    <>
      {/* Premium Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 z-40 px-6 md:px-16 flex items-center justify-between border-b border-white/5 bg-paper/10 backdrop-blur-xl">
        <div className="flex items-center gap-6">
          <a href="#hero" className="font-display uppercase tracking-wider text-sm hover:opacity-70 transition-opacity">
            MR. KAPFUDZARUWA&middot;
          </a>
          <span className="hidden md:inline font-mono text-[9px] text-white/30 tracking-widest uppercase">
            [ PORTFOLIO ]
          </span>
        </div>

        <nav className="flex items-center gap-6 font-mono text-xs tracking-wider">
          <a href="#work" className="hover:text-cyan transition-colors">WORK</a>
          <a href="#about" className="hover:text-cyan transition-colors">ABOUT</a>
          <a href="#tools" className="hover:text-cyan transition-colors">TOOLS</a>
          <a href="#contact" className="hover:text-cyan transition-colors">CONTACT</a>
        </nav>
      </header>

      <section
        id="hero"
        className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 overflow-hidden pt-24 transition-all duration-300"
      >
        <div className="relative z-10 w-full">
        <p className="font-mono text-xs md:text-sm tracking-[0.3em] text-white/40 mb-6 mt-8">
          PORTFOLIO 2026
        </p>

        {/* Clean Hero Header */}
        <h1 className="relative font-display uppercase leading-[0.85] text-[18vw] md:text-[15vw] select-none py-4 text-white flex flex-col">
          <span className="relative inline-block tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-white/40">
            {NAME}
          </span>
          <span className="text-3xl md:text-5xl text-white/40 font-mono tracking-[0.3em] font-normal mt-2 ml-1">
            KAPFUDZARUWA
          </span>
        </h1>

        {/* Subtitles */}
        <div className="mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-white/10 pb-8">
          <p className="font-mono text-sm md:text-base tracking-[0.2em]">{ROLE}</p>
          <p className="font-mono text-sm md:text-base tracking-[0.2em] text-white/60">
            HARARE, ZW &middot; AVAILABLE FOR WORK
          </p>
        </div>

        <div className="absolute bottom-10 left-6 md:left-16 font-mono text-xs tracking-[0.2em] text-white/40 animate-bounce motion-reduce:animate-none">
          SCROLL ↓
        </div>
        </div>
      </section>
    </>
  )
}
