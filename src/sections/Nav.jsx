import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useApply } from '../components/ApplyModal'
import logo from '../assets/logo.jpg'

const links = [
  { label: 'About', href: '#about' },
  { label: 'What We Do', href: '#services' },
  { label: 'Auditions', href: '#process' },
  { label: 'Gallery', href: '#gallery' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { openApply } = useApply()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled ? 'bg-black/85 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a href="#top" aria-label="TFN — back to top" className="block h-10 w-32 overflow-hidden">
          <img src={logo} alt="TFN logo" className="h-full w-full object-cover mix-blend-screen" />
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[12px] font-medium tracking-[0.24em] uppercase text-mist transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={openApply}
              className="cursor-pointer border border-gold px-5 py-2 text-[12px] font-semibold tracking-[0.24em] uppercase text-gold transition-colors hover:bg-gold hover:text-black"
            >
              Apply Now
            </button>
          </li>
        </ul>

        <button
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span className={`h-px w-7 bg-white transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
          <span className={`h-px w-7 bg-white transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-black/95 px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-5">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-sm tracking-[0.2em] uppercase text-mist"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => { setOpen(false); openApply() }}
                className="text-sm tracking-[0.2em] uppercase text-gold"
              >
                Apply Now
              </button>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  )
}
