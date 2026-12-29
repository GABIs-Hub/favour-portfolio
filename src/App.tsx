import About from './components/portfolio/About'
import Certifications from './components/portfolio/Certifications'
import Contact from './components/portfolio/Contact'
import Experience from './components/portfolio/Experience'
import Footer from './components/portfolio/Footer'
import Hero from './components/portfolio/Hero'
import Navbar from './components/portfolio/Navbar'
import Projects from './components/portfolio/Projects'
import Skills from './components/portfolio/Skills'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-header -translate-y-20 bg-ink px-5 py-3 text-paper focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
