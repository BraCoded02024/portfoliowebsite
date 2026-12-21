import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { featuredProjects, moreProjects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectModal } from './ProjectModal'
import { contactInfo } from '../data/contact'
import { SECTION } from '../data/sections'
import { useSectionNav } from '../context/SectionNavContext'

const engineeringAreas = [
  {
    title: 'Full-stack development',
    body: 'React and Next.js frontends with Node.js APIs and PostgreSQL, MongoDB or MySQL data layers.',
    goTo: SECTION.skills,
    linkLabel: 'See skills →',
  },
  {
    title: 'Mobile applications',
    body: 'Flutter and React Native apps, including computer-vision tooling with real-time feedback.',
  },
  {
    title: 'Technical experience',
    body: 'Founder and lead engineer at CODETECHS, with delivery across enterprise and AI products.',
    goTo: SECTION.experience,
    linkLabel: 'See experience →',
  },
  {
    title: 'GitHub & contributions',
    body: 'Code and technical contributions are published on GitHub.',
    href: contactInfo.github,
    linkLabel: 'Open GitHub →',
  },
]

export function ProjectsSection() {
  const [detailProject, setDetailProject] = useState(null)
  const { goTo } = useSectionNav()

  return (
    <section id="projects" className="flex h-full min-h-0 flex-col bg-surface">
      <div
        className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain px-4 pb-20 pt-4 sm:px-6 sm:pb-10"
        data-section-scroll
      >
        <div className="mx-auto w-full max-w-6xl shrink-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-muted">
            Software Engineering
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Products and systems I have built
          </h2>
          <p className="mt-4 max-w-2xl text-base text-ink-muted">
            Full-stack and mobile software delivered through CODETECHS and independent work —
            enterprise platforms, AI applications and production systems.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringAreas.map((area) => (
              <li
                key={area.title}
                className="rounded-lg border border-border bg-surface-elevated px-4 py-4"
              >
                <p className="text-sm font-semibold text-ink">{area.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{area.body}</p>
                {area.href && (
                  <a
                    href={area.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-accent hover:underline"
                  >
                    {area.linkLabel}
                  </a>
                )}
                {area.goTo !== undefined && (
                  <button
                    type="button"
                    onClick={() => goTo(area.goTo)}
                    className="mt-2 block text-sm font-semibold text-accent hover:underline"
                  >
                    {area.linkLabel}
                  </button>
                )}
              </li>
            ))}
          </ul>

          <h3 className="mt-12 font-display text-2xl tracking-tight text-ink">
            Featured case studies
          </h3>
          <p className="mt-3 max-w-2xl text-sm text-ink-muted">
            Selected projects with architecture decisions, business impact, and production
            delivery.
          </p>
        </div>

        <div className="mx-auto mt-8 grid w-full max-w-6xl gap-6 md:grid-cols-2 md:gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onViewDetail={setDetailProject}
              featured
            />
          ))}
        </div>

        <div className="mx-auto mt-14 w-full max-w-6xl shrink-0">
          <h3 className="font-display text-2xl tracking-tight text-ink">More projects</h3>
          <p className="mt-3 max-w-2xl text-sm text-ink-muted">
            Additional products across food ordering, retail, streaming, and institutional
            systems.
          </p>
        </div>

        <div className="mx-auto mt-8 grid w-full max-w-6xl gap-6 md:grid-cols-2 md:gap-8">
          {moreProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index + featuredProjects.length}
              onViewDetail={setDetailProject}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {detailProject && (
          <ProjectModal
            key={detailProject.id}
            project={detailProject}
            onClose={() => setDetailProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
