import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'

const FORM_REFERENCE = 'https://drive.google.com/file/d/1jkT8lImm7UOKuKcytW78XU2156rXihsO/view'

const guidelines = [
  'Record a clean video — no background music',
  'Follow the official reference format',
  'Ensure clear visibility and confidence',
]

export default function VideoGuide() {
  const [playing, setPlaying] = useState(false)

  return (
    <section id="guide" className="border-y border-white/10 bg-panel px-6 py-24 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="mb-4 text-[12px] font-medium tracking-[0.34em] uppercase text-gold">Audition Reference</p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Watch before you record
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-smoke">
            Your next step after the online application is the audition video. All submissions are carefully
            reviewed by our selection team, and shortlisted candidates are announced on Instagram.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-12">
          <div className="relative mx-auto aspect-video max-w-3xl overflow-hidden border border-white/15 bg-black">
            {playing ? (
              <video
                src={`${import.meta.env.BASE_URL}media/audition-guide.mp4`}
                controls
                autoPlay
                className="h-full w-full object-contain"
              >
                Your browser does not support video playback.
              </video>
            ) : (
              <button
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 flex flex-col items-center justify-center gap-6"
                aria-label="Play the audition reference video"
              >
                <span className="play-ring relative flex h-20 w-20 items-center justify-center rounded-full border border-gold transition-transform duration-300 group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-gold" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="text-[11px] tracking-[0.3em] uppercase text-mist">Play reference video</span>
              </button>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.25} className="mt-12">
          <ul className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-sm text-mist sm:flex-row sm:justify-center sm:gap-8">
            {guidelines.map((g) => (
              <li key={g} className="flex items-center gap-2.5">
                <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                {g}
              </li>
            ))}
          </ul>
          <motion.a
            href={FORM_REFERENCE}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03 }}
            className="mt-8 inline-block border-b border-gold pb-1 text-[12px] tracking-[0.26em] uppercase text-gold"
          >
            View the official form reference →
          </motion.a>
        </Reveal>
      </div>
    </section>
  )
}
