import Navbar from '../components/Navbar'
import Hero from '../sections/Hero'
import About from '../sections/About'
import SelectedProjects from '../sections/SelectedProjects'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SelectedProjects />
      </main>
    </>
  )
}