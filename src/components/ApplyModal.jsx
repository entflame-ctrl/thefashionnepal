import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const APPLY_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScQatY7-e1uVTOK37dlH9mMDscIltOXwwdifM1BfLSVJuT6Bg/viewform?embedded=true'

const ApplyContext = createContext({ openApply: () => {} })

export const useApply = () => useContext(ApplyContext)

export function ApplyProvider({ children }) {
  // mounted keeps the dialog in the DOM through the exit fade; closing drives the fade-out
  const [mounted, setMounted] = useState(false)
  const [closing, setClosing] = useState(false)
  const timerRef = useRef(null)

  const openApply = () => {
    clearTimeout(timerRef.current)
    setClosing(false)
    setMounted(true)
  }

  const closeApply = () => {
    setClosing(true)
    timerRef.current = setTimeout(() => {
      setMounted(false)
      setClosing(false)
    }, 350)
  }

  // Lock page scroll + close on Escape while the modal is open
  useEffect(() => {
    if (!mounted) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && closeApply()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [mounted])

  useEffect(() => () => clearTimeout(timerRef.current), [])

  return (
    <ApplyContext.Provider value={{ openApply }}>
      {children}

      {mounted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: closing ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={closeApply}
          role="dialog"
          aria-modal="true"
          aria-label="TFN application form"
        >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={closing ? { opacity: 0, y: 40, scale: 0.97 } : { opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-[88vh] w-full max-w-3xl flex-col border border-gold/40 bg-panel"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div>
                  <p className="text-[11px] tracking-[0.3em] uppercase text-gold">The Fashion Nepal</p>
                  <h2 className="font-accent text-lg text-white">Application Form</h2>
                </div>
                <button
                  onClick={closeApply}
                  aria-label="Close application form"
                  className="group flex h-10 w-10 items-center justify-center border border-white/20 transition-colors hover:border-gold"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-white transition-colors group-hover:stroke-gold" strokeWidth="1.5" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Embedded Google Form */}
              <iframe
                src={APPLY_FORM_URL}
                title="TFN application form"
                className="min-h-0 w-full flex-1 bg-white"
                loading="lazy"
              >
                Loading…
              </iframe>
            </motion.div>
        </motion.div>
      )}
    </ApplyContext.Provider>
  )
}
