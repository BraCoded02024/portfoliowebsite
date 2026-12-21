/**
 * SEO & branding — update before production deploy.
 * VITE_SITE_URL in .env overrides SITE_CANONICAL (no trailing slash).
 */
export const SITE_CANONICAL = (
  import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') || 'https://bernardowusu.com'
).replace(/\/$/, '')

export const PERSON = {
  name: 'Bernard Owusu',
  alternateName: ['Bernard', 'Bernard Owusu Software Engineer', 'Bernard Owusu Researcher'],
  /** Primary (academic) identity. */
  jobTitle: 'Emerging Researcher in Human-Centred Cybersecurity and Privacy Engineering',
  /** Supporting (professional) identity. */
  supportingTitle: 'Software Engineer | Full-Stack and Mobile Development',
  description:
    'Bernard Owusu is an emerging researcher in human-centred cybersecurity and privacy engineering, and a software engineer (full-stack and mobile) and founder of CODETECHS.',
}

/** Link to your business site — set the exact URL you use publicly. */
export const COMPANY = {
  name: 'CODETECHS',
  url: 'https://codedtechs.com',
}
