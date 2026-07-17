import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'

const services = [
  {
    title: 'Nationwide Auditions',
    body: 'Open calls across every province — every face in Nepal gets a fair shot at the runway.',
    icon: 'M12 3v18m-7-9h14',
  },
  {
    title: 'Model Grooming & Training',
    body: 'Professional runway coaching, posture, poise, and presence shaped by industry mentors.',
    icon: 'M4 20l5-5m0 0l11-11M9 15l-5 5m11-16l5 5',
  },
  {
    title: 'Runway Shows',
    body: 'High-end runway productions and exclusive fashion events staged for national audiences.',
    icon: 'M3 21h18M6 21V8l6-5 6 5v13',
  },
  {
    title: 'Brand Collaborations',
    body: 'Campaign placements with influential fashion brands looking for fresh Nepali faces.',
    icon: 'M8 12a4 4 0 108 0 4 4 0 00-8 0zm-5 0h2m14 0h2M12 3v2m0 14v2',
  },
  {
    title: 'Portfolio Development',
    body: 'Editorial fashion photography that turns your look into a professional portfolio.',
    icon: 'M4 7h3l2-3h6l2 3h3v13H4V7zm8 9a3 3 0 100-6 3 3 0 000 6z',
  },
  {
    title: 'Talent Promotion',
    body: 'Media exposure and career pathways that carry Nepali talent to international stages.',
    icon: 'M5 13l4 4L19 7',
  },
]

export default function Services() {
  return (
    <section id="services" className="border-y border-white/10 bg-panel px-6 py-24 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="mb-4 text-center text-[12px] font-medium tracking-[0.34em] uppercase text-gold">What We Do</p>
          <h2 className="mx-auto max-w-2xl text-center font-display text-3xl font-bold text-white sm:text-4xl">
            From raw potential to professional excellence
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
              className="group bg-panel p-9 transition-shadow duration-300 hover:shadow-[0_18px_50px_-12px_rgba(212,175,55,0.18)]"
            >
              <svg
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"
                className="mb-6 h-8 w-8 text-smoke transition-colors duration-300 group-hover:text-gold"
                aria-hidden="true"
              >
                <path d={s.icon} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h3 className="font-accent text-xl text-white">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-smoke">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
