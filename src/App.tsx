import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Expertise } from './components/Expertise'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Education } from './components/Education'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-6">
        <Hero />
        <Expertise />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
