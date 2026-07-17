import { motion } from 'framer-motion'

const line = 'Where Nepal’s next generation of fashion icons begins.'
const words = line.split(' ')

export default function Statement() {
  return (
    <section className="border-y border-white/10 bg-black px-6 py-24 sm:py-32">
      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-100px' }}
        transition={{ staggerChildren: 0.08 }}
        className="mx-auto max-w-4xl text-center font-accent text-3xl leading-snug text-white sm:text-4xl lg:text-5xl"
        aria-label={line}
      >
        {words.map((w, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: 'easeOut' } },
            }}
            className={`mr-[0.28em] inline-block ${w === 'fashion' || w === 'icons' ? 'text-gold italic' : ''}`}
          >
            {w}
          </motion.span>
        ))}
      </motion.p>
    </section>
  )
}
