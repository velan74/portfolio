import { useScrollFade } from './hooks/useScrollFade'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Resume from './components/Resume'

export default function App() {
  useScrollFade()

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Resume/>
      <Contact />
      <Footer />
    </div>
  )
}