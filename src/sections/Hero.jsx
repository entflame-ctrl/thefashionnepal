import { motion } from 'framer-motion'
import Button from '../components/Button'
import { useApply } from '../components/ApplyModal'
import heroPoster from '../assets/stage-wide.jpeg'

const rise = {
  hidden: { opacity: 0, y: 40 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const { openApply } = useApply()
  return (
    <section id="top" className="relative flex h-svh min-h-[640px] items-center overflow-hidden">
      {/* Backdrop — muted runway video with slow Ken Burns drift */}
      <div className="absolute inset-0">
        <video
          src={`${import.meta.env.BASE_URL}media/runway-1.mp4`}
          poster={heroPoster}
          autoPlay
          muted
          loop
          playsInline
          className="kenburns h-full w-full object-cover object-center"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <motion.p
            variants={rise} initial="hidden" animate="show" custom={0}
            className="mb-6 flex items-center gap-4 text-[12px] font-medium tracking-[0.34em] uppercase text-gold"
          >
            <span className="inline-block h-px w-10 bg-gold" aria-hidden="true" />
            Nepal's Premium Fashion Platform
          </motion.p>

          <motion.h1
            variants={rise} initial="hidden" animate="show" custom={1}
            className="font-display text-5xl leading-[1.05] font-bold text-white sm:text-6xl lg:text-7xl"
          >
            The Fashion
            <span className="block text-gold">Nepal</span>
          </motion.h1>

          <motion.p
            variants={rise} initial="hidden" animate="show" custom={2}
            className="mt-7 font-accent text-xl italic text-mist sm:text-2xl"
          >
            Discover. Transform. Rise.
          </motion.p>

          <motion.div
            variants={rise} initial="hidden" animate="show" custom={3}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button onClick={openApply} variant="gold">Apply Now</Button>
            <Button href="#guide" variant="ghost">Watch Audition Guide</Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="h-12 w-px bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  )
}
