import Cursor from './components/Cursor.jsx'
import Sketch from './components/Sketch.jsx'
import Nav from './components/Nav.jsx'
import Hero, { Marquee } from './components/Hero.jsx'
import Work from './components/Work.jsx'
import { Process, Toolkit, Reviews, About, Contact, Footer } from './components/Sections.jsx'

export default function App() {
  return (
    <>
      <a href="#work" className="skip">Skip to work</a>
      <Cursor />
      <Sketch />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Toolkit />
        <Process />
        <Reviews />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
