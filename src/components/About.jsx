import { COMPANY } from '../data/site'
import { academicPositioning } from '../data/research'
import { SECTION } from '../data/sections'
import { useSectionNav } from '../context/SectionNavContext'

export function About() {
  const { goTo } = useSectionNav()

  return (
    <section
      id="about"
      className="flex h-full min-h-0 flex-col overflow-hidden bg-surface-elevated"
    >
      <div
        className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain px-4 py-8 pb-20 sm:px-6 sm:pb-8"
        data-section-scroll
      >
        <div className="mx-auto my-auto w-full max-w-6xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-muted">
            About
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Emerging researcher. Software engineer. Founder.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            <strong className="font-semibold text-ink">Bernard Owusu</strong> is an emerging
            researcher in human-centred cybersecurity and privacy engineering, and an experienced
            software engineer. He holds a First Class BSc in Information Technology and is the
            founder of{' '}
            <a
              href={COMPANY.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline decoration-border underline-offset-4 hover:decoration-accent"
            >
              {COMPANY.name}
            </a>
            , where he leads full-stack, mobile and AI projects from technical strategy through
            production.
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {academicPositioning}
          </p>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            <li className="rounded-lg border border-accent/30 bg-surface px-4 py-4 ring-1 ring-accent/10">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                Academic &amp; Research
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Academic profile, research interests, the Beyond the Firewall case study, and
                research outputs.
              </p>
              <button
                type="button"
                onClick={() => goTo(SECTION.research)}
                className="mt-3 text-sm font-semibold text-accent hover:underline"
              >
                Explore research →
              </button>
            </li>
            <li className="rounded-lg border border-border bg-surface px-4 py-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                Software Engineering
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Full-stack and mobile products, enterprise systems, and technical experience built
                through CODETECHS.
              </p>
              <button
                type="button"
                onClick={() => goTo(SECTION.software)}
                className="mt-3 text-sm font-semibold text-accent hover:underline"
              >
                Explore engineering →
              </button>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
