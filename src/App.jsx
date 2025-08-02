import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProfessionalPhoto from './components/ProfessionalPhoto'
import Skills from './components/Skills'
import Projects from './components/Projects'
// import Research from './components/Research'
import Resume from './components/Resume'
import ContactCard from './components/ContactCard'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="min-h-screen bg-white text-primary-900">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        <Hero />
        <ProfessionalPhoto />
        <Skills />
        <Projects />
        {/* <Research /> */}
        <Resume />
        <ContactCard />
      </main>
      <Footer />
    </div>
  )
}

export default App
