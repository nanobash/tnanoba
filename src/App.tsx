import { Hero } from './components/Hero'
import { About } from './components/About'
import { Expertise } from './components/Expertise'
import { Experience } from './components/Experience'

function App() {
  return (
    <main className="mx-auto max-w-3xl px-6">
      <Hero />
      <About />
      <Expertise />
      <Experience />
    </main>
  )
}

export default App
