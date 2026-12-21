import { useEffect, useState } from 'react'

/**
 * Shows an embedded PDF once the file exists in /public.
 * The host answers unknown paths with index.html, so we check the content type, not the status.
 */
export function PdfViewer({ src, title }) {
  const [state, setState] = useState('checking')

  useEffect(() => {
    let cancelled = false
    fetch(src, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') ?? ''
        if (!cancelled) setState(res.ok && type.includes('pdf') ? 'ready' : 'missing')
      })
      .catch(() => {
        if (!cancelled) setState('missing')
      })
    return () => {
      cancelled = true
    }
  }, [src])

  if (state === 'ready') {
    return (
      <div>
        <div className="overflow-hidden rounded-lg border border-border bg-surface-elevated">
          <iframe
            src={`${src}#view=FitH`}
            title={title}
            className="h-[70vh] min-h-[28rem] w-full"
            loading="lazy"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Open in a new tab
          </a>
          <a
            href={src}
            download
            className="inline-flex items-center justify-center rounded-md border border-border bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/20"
          >
            Download PDF
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-dashed border-border bg-surface-elevated p-6 text-center">
      <p className="text-sm font-medium text-ink">
        {state === 'checking' ? 'Checking for the presentation…' : 'Presentation PDF coming soon'}
      </p>
      {state === 'missing' && (
        <p className="mt-2 text-sm text-ink-muted">
          The original presentation will be viewable here once it is published.
        </p>
      )}
    </div>
  )
}
