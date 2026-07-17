import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { useApply } from '../components/ApplyModal'

const steps = [
  { n: '01', title: 'Apply Online', body: 'Complete the official application form with your details and photographs.' },
  { n: '02', title: 'Submit Video', body: 'Record a clean audition video — no background music, clear visibility, full confidence.' },
  { n: '03', title: 'Get Shortlisted', body: 'Our selection team reviews every submission. Shortlists are announced on Instagram.' },
  { n: '04', title: 'Final Selection', body: 'Shortlisted candidates advance to grooming, training, and the TFN runway.' },
]

export default function Process() {
  const { openApply } = useApply()
  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 0.8', 'end 0.5'] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
      <Reveal>
        <p className="mb-4 text-[12px] font-medium tracking-[0.34em] uppercase text-gold">Audition Process</p>
        <h2 className="max-w-xl font-display text-3xl font-bold text-white sm:text-4xl">
          Four steps between you and the runway
        </h2>
      </Reveal>

      <div ref={trackRef} className="relative mt-16">
        {/* Progress line — draws as you scroll */}
        <div className="absolute top-0 bottom-0 left-[7px] w-px bg-white/10 lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" aria-hidden="true">
          <motion.div
            style={{ scaleY: lineScale, scaleX: lineScale }}
            className="h-full w-full origin-top bg-gold lg:origin-left"
          />
        </div>

        <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
              className="relative pl-10 lg:pt-10 lg:pl-0"
            >
              <span className="absolute top-0 left-0 h-[15px] w-[15px] rounded-full border border-gold bg-black lg:top-0" aria-hidden="true">
                <span className="absolute inset-[4px] rounded-full bg-gold" />
              </span>
              <p className="font-display text-sm tracking-[0.3em] text-gold">{s.n}</p>
              <h3 className="mt-2 font-accent text-xl text-white">{s.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-smoke">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>

      <Reveal delay={0.3} className="mt-16">
        <Button onClick={openApply} variant="gold">Submit Your Audition</Button>
      </Reveal>
    </section>
  )
}
