import { education } from '../data/research'
import { contactInfo, cvPath } from '../data/contact'
import { AcademicCvCard } from './AcademicCvCard'

export function EducationSection() {
  return (
    <section id="education" className="flex h-full min-h-0 flex-col bg-surface-elevated">
      <div
        className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain px-4 py-8 pb-20 sm:px-6 sm:pb-8"
        data-section-scroll
      >
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-muted">
            Education
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Academic background
          </h2>

          <article className="mt-8 rounded-lg border border-border bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl text-ink sm:text-2xl">{education.degree}</h3>
                <p className="mt-1 text-sm font-medium text-ink-muted">{education.institution}</p>
              </div>
              <span className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                {education.honours}
              </span>
            </div>

            <dl className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  Classification
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">{education.honours}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  FGPA
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">{education.fgpa}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  Graduation
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">{education.graduation}</dd>
              </div>
            </dl>
          </article>

          <div className="mt-10">
            <h3 className="font-display text-xl text-ink sm:text-2xl">Relevant coursework</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <li
                  key={course}
                  className="rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <AcademicCvCard />
            <div className="rounded-lg border border-border bg-surface p-5">
              <h3 className="font-display text-lg text-ink">Professional CV</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Software engineering experience, projects and technical skills.
              </p>
              <a
                href={cvPath}
                download
                className="mt-4 inline-flex items-center justify-center rounded-md border border-border bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/20"
              >
                Download CV
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="mt-4 ml-3 inline-block text-sm font-medium text-ink-muted hover:text-ink"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
