import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { useApply } from '../components/ApplyModal'

export default function FinalCTA() {
  const { openApply } = useApply()
  return (
    <section id="apply" className="gradient-drift relative overflow-hidden px-6 py-28 text-center sm:py-40">
      <Reveal>
        <p className="mb-5 text-[12px] font-medium tracking-[0.34em] uppercase text-gold">Join the Experience</p>
        <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight font-bold text-white sm:text-5xl lg:text-6xl">
          Your Journey <span className="text-gold">Starts Here</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl font-accent text-lg italic text-mist sm:text-xl">
          Step into the spotlight and redefine your future. This is where futures are shaped,
          identities are defined, and stars are born.
        </p>
      </Reveal>

      <Reveal delay={0.2} className="mt-12 flex flex-wrap justify-center gap-4">
        <Button onClick={openApply} variant="gold" pulse>
          Apply Now
        </Button>
        <Button href="#guide" variant="ghost">Submit Video</Button>
      </Reveal>

      <Reveal delay={0.35}>
        <p className="mt-14 text-[11px] tracking-[0.3em] uppercase text-smoke">
          Shortlisted candidates are announced on our Instagram
        </p>
      </Reveal>
    </section>
  )
}
