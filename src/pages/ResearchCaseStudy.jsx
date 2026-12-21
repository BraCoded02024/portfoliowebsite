import { useEffect } from 'react'
import { motion as Motion } from 'framer-motion'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { PdfViewer } from '../components/PdfViewer'
import { SECTION } from '../data/sections'
import { beyondTheFirewall as study } from '../data/research'
import { PERSON, SITE_CANONICAL } from '../data/site'

const ease = [0.22, 1, 0.36, 1]

function Block({ eyebrow, title, children }) {
  return (
    <section className="mt-12">
      {eyebrow && (
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-muted">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-display text-2xl tracking-tight text-ink sm:text-3xl">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function BulletList({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted sm:text-base">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function usePageSeo() {
  useEffect(() => {
    const url = `${SITE_CANONICAL}/research/${study.slug}`
    const title = `${study.shortTitle} | Research case study | ${PERSON.name}`
    document.title = title

    const setMeta = (attr, key, content) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }
    setMeta('name', 'description', study.description)
    setMeta('property', 'og:type', 'article')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', study.description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', study.description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)

    const id = 'research-jsonld'
    let script = document.getElementById(id)
    if (!script) {
      script = document.createElement('script')
      script.id = id
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: study.title,
      description: study.description,
      url,
      author: { '@type': 'Person', name: PERSON.name, url: SITE_CANONICAL },
      about: ['Phishing', 'Social engineering', 'Developer security', 'Human factors in cybersecurity'],
    })
  }, [])
}

export function ResearchCaseStudy() {
  usePageSeo()

  return (
    <div className="fixed inset-0 z-0 flex flex-col bg-surface">
      <Navbar activeOverride={SECTION.research} />
      <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain pt-28 lg:pt-20">
        <Motion.main
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
          className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10"
        >
          <a
            href="/#research"
            className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            ← Back to research
          </a>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                Research case study
              </span>
              <span className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-ink-muted">
                {study.status}
              </span>
            </div>
            <h1 className="mt-4 font-display text-3xl leading-[1.12] tracking-tight text-ink sm:text-4xl">
              {study.title}
            </h1>
            <p className="mt-4 text-sm text-ink-muted sm:text-base">
              By <span className="font-medium text-ink">{PERSON.name}</span> · Independently
              conceptualised and led
            </p>
          </header>

          <Block eyebrow="Overview" title="Project overview">
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">{study.overview}</p>
          </Block>

          <Block eyebrow="Why" title="Research motivation">
            <BulletList items={study.motivation} />
          </Block>

          <Block eyebrow="Aims" title="Research objectives">
            <BulletList items={study.objectives} />
          </Block>

          <Block eyebrow="Method" title="Assessment approach">
            <div className="grid gap-4 md:grid-cols-3">
              {study.approach.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-lg border border-border bg-surface-elevated p-5"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-2 font-display text-lg text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.body}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block eyebrow="Simulation" title="Authorised simulation">
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">{study.simulation}</p>
          </Block>

          <Block eyebrow="Data" title="Recorded observations">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {study.observations.map((item) => (
                <li
                  key={item.label}
                  className="rounded-lg border border-border bg-surface-elevated p-5"
                >
                  <p className="font-display text-4xl tracking-tight text-accent">{item.value}</p>
                  <p className="mt-2 text-sm font-semibold text-ink">{item.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.note}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink-muted">
              Figures are shown exactly as reported. The total number of recipients is not stated.
            </p>
          </Block>

          <Block eyebrow="Findings" title="Results reported in the original presentation">
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">{study.results}</p>
          </Block>

          <Block eyebrow="Meaning" title="Security implications">
            <BulletList items={study.implications} />
          </Block>

          <Block eyebrow="Action" title="Recommendations">
            <BulletList items={study.recommendations} />
          </Block>

          <Block eyebrow="Scope" title="Limitations">
            <BulletList items={study.limitations} />
          </Block>

          <Block eyebrow="Role" title="My contribution">
            <BulletList items={study.contribution} />
          </Block>

          <Block eyebrow="Source" title="Original presentation">
            <PdfViewer src={study.pdfPath} title={`${study.shortTitle} — original presentation`} />
          </Block>

          <p className="mt-12 rounded-lg border border-border bg-surface-elevated p-4 text-xs leading-relaxed text-ink-muted">
            No employee credentials, identities or confidential company information appear on this
            page or in the figures above.
          </p>
        </Motion.main>
        <Footer />
      </div>
    </div>
  )
}
