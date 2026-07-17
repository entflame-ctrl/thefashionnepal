import { useApply } from '../components/ApplyModal'
import logo from '../assets/logo.jpg'

const cols = [
  {
    title: 'Explore',
    links: [
      { label: 'About TFN', href: '#about' },
      { label: 'What We Do', href: '#services' },
      { label: 'Audition Process', href: '#process' },
      { label: 'Gallery', href: '#gallery' },
    ],
  },
  {
    title: 'Auditions',
    links: [
      { label: 'Apply Now', apply: true },
      { label: 'Video Guide', href: '#guide' },
      {
        label: 'Form Reference',
        href: 'https://drive.google.com/file/d/1jkT8lImm7UOKuKcytW78XU2156rXihsO/view',
        external: true,
      },
    ],
  },
  {
    title: 'Follow',
    links: [
      {
        label: 'Instagram — @tfnrunway',
        href: 'https://www.instagram.com/tfnrunway?igsh=MTdhZWlqYmY5dThm',
        external: true,
      },
    ],
  },
]

export default function Footer() {
  const { openApply } = useApply()
  return (
    <footer className="border-t border-white/10 bg-black px-6 pt-20 pb-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="h-14 w-44 overflow-hidden">
              <img src={logo} alt="TFN logo" className="h-full w-full object-cover mix-blend-screen" />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-smoke">
              The Fashion Nepal — Nepal's premium fashion stage. We look forward to witnessing your potential.
            </p>
          </div>

          {cols.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-5 text-[11px] font-semibold tracking-[0.3em] uppercase text-champagne">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.apply ? (
                      <button
                        type="button"
                        onClick={openApply}
                        className="cursor-pointer text-sm text-smoke transition-colors hover:text-gold"
                      >
                        {l.label}
                      </button>
                    ) : (
                      <a
                        href={l.href}
                        target={l.external ? '_blank' : undefined}
                        rel={l.external ? 'noreferrer' : undefined}
                        className="text-sm text-smoke transition-colors hover:text-gold"
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-smoke">© {new Date().getFullYear()} The Fashion Nepal. All rights reserved.</p>
          <p className="font-accent text-sm italic text-mist">Step forward with confidence — your journey begins here.</p>
          <p className="text-xs text-smoke">
            Developed by{' '}
            <a
              href="https://nemaxify.com/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold tracking-wide text-champagne transition-colors hover:text-gold"
            >
              NEMAX
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
