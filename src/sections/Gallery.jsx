import Reveal from '../components/Reveal'
import LazyImage from '../components/LazyImage'
import bridalRed from '../assets/bridal-red.jpeg'
import heritageWings from '../assets/heritage-wings.jpeg'
import goldCape from '../assets/gold-cape.jpeg'
import stageWide from '../assets/stage-wide.jpeg'

const shots = [
  { src: bridalRed, alt: 'Model in red bridal saree lifting a sheer veil on the runway', caption: 'Bridal Showcase', tall: true },
  { src: goldCape, alt: 'Designer in gold sequined cape walking the runway', caption: 'Designer Walk', tall: false },
  { src: heritageWings, alt: 'Model in traditional Nepali attire spreading a handwoven shawl', caption: 'Heritage Collection', tall: true },
  { src: stageWide, alt: 'Model in red on the runway before the TFN stage screen', caption: 'Grand Finale', tall: false },
]

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-10">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-[12px] font-medium tracking-[0.34em] uppercase text-gold">Featured Moments</p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">From the TFN stage</h2>
          </div>
          <a
            href="https://www.instagram.com/tfnrunway?igsh=MTdhZWlqYmY5dThm"
            target="_blank"
            rel="noreferrer"
            className="border-b border-white/30 pb-1 text-[12px] tracking-[0.26em] uppercase text-mist transition-colors hover:border-gold hover:text-gold"
          >
            More on Instagram →
          </a>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shots.map((s, i) => (
          <Reveal key={s.caption} delay={i * 0.12}>
            <figure className="group relative overflow-hidden">
              <LazyImage
                src={s.src}
                alt={s.alt}
                className={s.tall ? 'aspect-[3/4]' : 'aspect-[3/4] sm:mt-10'}
                imgClassName="grayscale-[65%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/90 to-transparent p-5 pt-14 text-[11px] tracking-[0.28em] uppercase text-champagne opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {s.caption}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
