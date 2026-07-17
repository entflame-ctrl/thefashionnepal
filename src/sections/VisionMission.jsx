import Reveal from '../components/Reveal'

export default function VisionMission() {
  return (
    <section className="border-y border-white/10 bg-panel px-6 py-24 sm:py-32 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <p className="mb-6 text-[12px] font-medium tracking-[0.34em] uppercase text-gold">Our Mission</p>
          <p className="font-accent text-2xl leading-relaxed text-white sm:text-3xl">
            To empower emerging fashion talent in Nepal through world-class training, professional exposure,
            and meaningful career opportunities.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="mb-6 text-[12px] font-medium tracking-[0.34em] uppercase text-gold">Our Vision</p>
          <p className="font-accent text-2xl leading-relaxed text-white sm:text-3xl">
            To become Nepal's most trusted and influential fashion platform — representing Nepalese talent
            on the global stage.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
