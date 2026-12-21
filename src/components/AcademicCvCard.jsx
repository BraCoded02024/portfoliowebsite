import { academicCv } from '../data/research'
import { contactInfo } from '../data/contact'

export function AcademicCvCard() {
  return (
    <div className="rounded-lg border border-border bg-surface-elevated p-5">
      <h3 className="font-display text-lg text-ink">Academic CV</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        Education, research interests and research outputs in an academic format.
      </p>
      {academicCv.available ? (
        <a
          href={academicCv.path}
          download
          className="mt-4 inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Download academic CV
        </a>
      ) : (
        <a
          href={`mailto:${contactInfo.email}?subject=${encodeURIComponent('Academic CV request')}`}
          className="mt-4 inline-flex items-center justify-center rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/20"
        >
          Request academic CV
        </a>
      )}
    </div>
  )
}
