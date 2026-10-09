import WavingPortfolioLanding from "@/components/ui/waving-portfolio-landing"
import Navbar from "@/components/Navbar"
import About from "@/components/About"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import Experience from "@/components/Experience"
import Contact from "@/components/Contact"

export default function Home() {
  return (
    <main>
      <Navbar />

      {/* Hero — the animated waving poster */}
      <section id="hero">
        <WavingPortfolioLanding
          name="Reenk Rathod"
          year="2026"
          roles={["Full Stack Dev", "Blockchain & AI"]}
          lettersLeft={["P", "F"]}
          giantLetter="O"
          lettersRight={["RT", "LIO"]}
          title="Portfolio"
          greeting="Hi there!"
          accent="#e5262c"
          paper="#f6f4f0"
          ink="#141414"
          intro={true}
          height="100svh"
        />
      </section>

      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />

      <footer className="footer">
        <div className="container footer__inner">
          <p className="footer__copy">© 2026 Reenk Rathod. Engineered with precision & passion.</p>
          <p className="footer__made">Built with Next.js · Powered by EmailJS</p>
        </div>
      </footer>
    </main>
  )
}
