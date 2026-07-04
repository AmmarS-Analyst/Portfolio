import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Experience from '@/components/sections/Experience'
import Clients from '@/components/sections/Clients'
import Projects from '@/components/sections/Projects'
import OpenSourceSection from '@/components/sections/OpenSourceSection'
import Skills from '@/components/sections/Skills'
import Contact from '@/components/sections/Contact'
import { TooltipProvider } from '@/components/ui/tooltip'

export default function App() {
  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Clients />
          <Projects />
          <OpenSourceSection />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </TooltipProvider>
  )
}
