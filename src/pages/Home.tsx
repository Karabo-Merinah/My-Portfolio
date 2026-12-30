import Navbar from '../components/Navbar'
import Hero from '../sections/Hero'
import About from '../sections/About'
import SelectedProjects from '../sections/SelectedProjects'
import TechnicalSkills from '../sections/TechnicalSkills'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SelectedProjects />
        <TechnicalSkills />
      </main>
    </>
  )
}