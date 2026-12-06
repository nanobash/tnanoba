import { Hero } from './components/Hero'
import { About } from './components/About'
import { Expertise } from './components/Expertise'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Education } from './components/Education'

function App() {
  return (
    <main className="mx-auto max-w-3xl px-6">
      <Hero />
      <About />
      <Expertise />
      <Experience />
      <Skills />
      <Education />
    </main>
  )
}

export default App
