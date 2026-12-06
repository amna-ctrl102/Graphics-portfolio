import Nav from './components/Nav'
import Hero from './components/Hero'
import Project from './components/Project'
import About from './components/About'
import Tools from './components/Tools'
import Contact from './components/Contact'
import { projects } from './data'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Tools />
        <section id="work" className="scroll-mt-20">
          <h2 className="sr-only">Selected work</h2>
          {projects.map((p) => <Project key={p.id} p={p} />)}
        </section>
      </main>
      <Contact />
    </>
  )
}
