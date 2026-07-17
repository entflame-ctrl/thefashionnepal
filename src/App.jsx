import { useEffect } from 'react'
import Lenis from 'lenis'
import Cursor from './components/Cursor'
import { ApplyProvider } from './components/ApplyModal'
import Nav from './sections/Nav'
import Hero from './sections/Hero'
import Statement from './sections/Statement'
import About from './sections/About'
import Services from './sections/Services'
import Process from './sections/Process'
import VideoGuide from './sections/VideoGuide'
import Gallery from './sections/Gallery'
import InstagramFeed from './sections/InstagramFeed'
import VisionMission from './sections/VisionMission'
import FinalCTA from './sections/FinalCTA'
import Footer from './sections/Footer'

export default function App() {
  // Smooth scroll via Lenis, with anchor support
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return
      const target = document.querySelector(anchor.getAttribute('href'))
      if (target) {
        e.preventDefault()
        lenis.scrollTo(target, { offset: -70 })
      }
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <ApplyProvider>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <About />
        <Services />
        <Process />
        <VideoGuide />
        <Gallery />
        <InstagramFeed />
        <VisionMission />
        <FinalCTA />
      </main>
      <Footer />
    </ApplyProvider>
  )
}
