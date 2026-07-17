import Reveal from '../components/Reveal'

const INSTAGRAM_URL = 'https://www.instagram.com/tfnrunway'

export default function InstagramFeed() {
  return (
    <section id="portfolio" className="w-full pb-24 sm:pb-32">
      <Reveal className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-[12px] font-medium tracking-[0.34em] uppercase text-gold">Portfolio</p>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">@tfnrunway on Instagram</h2>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="border-b border-white/30 pb-1 text-[12px] tracking-[0.26em] uppercase text-mist transition-colors hover:border-gold hover:text-gold"
          >
            Follow us →
          </a>
        </div>
      </Reveal>

      {/* Full-bleed embed — height tracks width so the 6-post grid shows fully with no inner scroll */}
      <Reveal delay={0.15} className="mt-14">
        <iframe
          src={`${INSTAGRAM_URL}/embed`}
          title="TFN Instagram portfolio — @tfnrunway"
          loading="lazy"
          scrolling="no"
          className="block w-full bg-white"
          style={{ height: 'calc(66.7vw + 320px)', minHeight: '820px' }}
          allowtransparency="true"
        />
      </Reveal>
    </section>
  )
}
