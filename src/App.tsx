import './App.css'
import { Footer } from './components/Footer'
import { FormCandidature } from './components/FormCandidature'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Project } from './components/Project'
import { Requirements } from './components/Requirements'
import { ServicesSection } from './components/ServicesSection'

function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <ServicesSection />
      <Project />
      <Requirements />
      <FormCandidature />
      <Footer />
    </>
  )
}

export default App
