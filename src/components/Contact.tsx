import { useReveal } from '../hooks/useReveal'

export default function Contact() {
  const headingRef = useReveal<HTMLAnchorElement>()

  return (
    <section id="contact" className="px-6 md:px-16 py-28 md:py-36 border border-white/10 glass-panel glow-edge glow-shadow m-4 md:m-8 rounded-3xl relative z-10">
      <p className="font-mono text-[10px] tracking-[0.25em] text-ink/40 mb-6 uppercase">GOT A BRIEF?</p>
      <a
        ref={headingRef}
        href="mailto:hello@example.com"
        className="reveal font-display uppercase text-[10vw] md:text-[6vw] leading-[0.9] block hover:text-magenta transition-colors tracking-tight"
      >
        Let's make
        <br />
        something.
      </a>
      <div className="mt-12 flex flex-wrap gap-8 font-mono text-xs tracking-wider">
        <a href="leokapfy@gmail.com" className="hover:text-magenta transition-colors">
          EMAIL
        </a>
        <a href="#" className="hover:text-cyan transition-colors">
          INSTAGRAM
        </a>
        <a href="#" className="hover:text-yellow transition-colors">
          LINKEDIN
        </a>
      </div>
      <footer className="mt-28 font-mono text-[9px] text-ink/35 tracking-[0.25em] uppercase">
        END OF FILE &middot; PORTFOLIO_2026&middot; {new Date().getFullYear()}
      </footer>
    </section>
  )
}
