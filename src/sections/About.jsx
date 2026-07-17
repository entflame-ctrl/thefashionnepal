import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import LazyImage from '../components/LazyImage'
import aboutImg from '../assets/heritage-calm.jpeg'

export default function About() {
  const imgWrap = useRef(null)
  const { scrollYProgress } = useScroll({ target: imgWrap, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Editorial image with parallax drift */}
        <div ref={imgWrap} className="relative overflow-hidden">
          <motion.div style={{ y }} className="scale-110">
            <LazyImage
              src={aboutImg}
              alt="Model in traditional Nepali white and red attire on the TFN runway"
              className="aspect-[3/4] w-full"
            />
          </motion.div>
          <div className="absolute bottom-5 left-5 border border-gold/60 px-4 py-2 text-[11px] tracking-[0.3em] uppercase text-champagne backdrop-blur-sm">
            TFN Runway — Kathmandu
          </div>
        </div>

        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 text-[12px] font-medium tracking-[0.34em] uppercase text-gold">About TFN</p>
          <h2 className="font-display text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-5xl">
            A refined space where <span className="text-gold">ambition</span> meets <span className="text-gold">opportunity</span>
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-mist">
            <p>
              The Fashion Nepal is a premier national fashion platform dedicated to discovering, nurturing,
              and elevating the next generation of fashion talent across Nepal — connecting aspiring models
              with industry leaders, top designers, renowned photographers, and influential fashion brands.
            </p>
            <p>
              From nationwide auditions to high-end runway experiences, TFN transforms raw potential into
              professional excellence. More than a competition, it is a journey of confidence, creativity,
              and transformation.
            </p>
            <p>
              We believe true beauty lies in <span className="text-champagne">diversity</span>. Our platform
              proudly welcomes talent from every corner of Nepal, offering equal opportunity to shine on both
              national and international stages.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
