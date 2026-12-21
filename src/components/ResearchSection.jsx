import {
  academicPositioning,
  education,
  publicationsNote,
  researchInterests,
  researchOutputs,
  researchProjects,
} from '../data/research'
import { AcademicCvCard } from './AcademicCvCard'
import { SECTION } from '../data/sections'
import { useSectionNav } from '../context/SectionNavContext'

function Eyebrow({ children }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-muted">
      {children}
    </p>
  )
}

export function ResearchSection() {
  const { goTo } = useSectionNav()

  return (
    <section id="research" className="flex h-full min-h-0 flex-col bg-surface">
      <div
        className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain px-4 py-8 pb-20 sm:px-6 sm:pb-10"
        data-section-scroll
      >
        <div className="mx-auto w-full max-w-6xl">
          <Eyebrow>Academic &amp; Research</Eyebrow>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Human-centred cybersecurity and privacy engineering
          </h2>

          {/* Academic profile */}
          <div className="mt-8 grid gap-4 lg:grid-cols-5">
            <div className="rounded-lg border border-border bg-surface-elevated p-5 sm:p-6 lg:col-span-3">
              <h3 className="font-display text-xl text-ink">Academic profile</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {academicPositioning}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-surface-elevated p-5 sm:p-6 lg:col-span-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                Education
              </p>
              <p className="mt-2 font-display text-lg text-ink">{education.degree}</p>
              <p className="mt-1 text-sm text-ink-muted">{education.institution}</p>
              <p className="mt-3 text-sm text-ink-muted">
                {education.honours} · FGPA {education.fgpa}
              </p>
              <p className="text-sm text-ink-muted">Graduated {education.graduation}</p>
              <button
                type="button"
                onClick={() => goTo(SECTION.education)}
                className="mt-3 text-sm font-semibold text-accent hover:underline"
              >
                Full education →
              </button>
            </div>
          </div>

          {/* Research interests */}
          <div className="mt-12">
            <h3 className="font-display text-2xl tracking-tight text-ink">Research interests</h3>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted">
              Directions I want to study. These are interests, not completed studies.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {researchInterests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-lg border border-border bg-surface-elevated px-4 py-3 text-sm font-medium text-ink"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>

          {/* Research projects */}
          <div className="mt-12">
            <h3 className="font-display text-2xl tracking-tight text-ink">Research projects</h3>
            <div className="mt-5 grid gap-6 md:grid-cols-2 md:gap-8">
              {researchProjects.map((project) => {
                const completed = project.kind === 'Completed research'
                return (
                  <article
                    key={project.id}
                    className={`flex h-full flex-col rounded-lg border bg-surface-elevated p-5 sm:p-6 ${
                      completed ? 'border-accent/30 ring-1 ring-accent/10' : 'border-border'
                    }`}
                  >
                    <span
                      className={`w-fit rounded-md px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                        completed
                          ? 'bg-accent text-white'
                          : 'border border-border bg-surface text-ink-muted'
                      }`}
                    >
                      {project.kind}
                    </span>
                    <h4 className="mt-3 font-display text-lg leading-snug tracking-tight text-ink">
                      {project.title}
                    </h4>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2" aria-label="Topics">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-border bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5">
                      {project.href ? (
                        <a
                          href={project.href}
                          className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                        >
                          Read the case study
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => goTo(SECTION[project.linkSection])}
                          className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/20"
                        >
                          {project.linkLabel}
                        </button>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          {/* Publications and outputs + CV */}
          <div className="mt-12 grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <h3 className="font-display text-2xl tracking-tight text-ink">
                Publications and research outputs
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                {publicationsNote}
              </p>
              <ul className="mt-5 space-y-3">
                {researchOutputs.map((output) => (
                  <li
                    key={output.id}
                    className="rounded-lg border border-border bg-surface-elevated p-4"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                      {output.type}
                    </p>
                    <a
                      href={output.href}
                      className="mt-1 block text-sm font-semibold text-ink hover:text-accent"
                    >
                      {output.title}
                    </a>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{output.note}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-2">
              <AcademicCvCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
