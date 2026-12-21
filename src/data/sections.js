/**
 * Section order of the flip-book. Edit here to reorder pages — the Navbar, the side
 * navigation and the in-page "go to" buttons all read from SECTION.
 */
export const SECTION_LABELS = [
  'Intro',
  'About',
  'Research',
  'Software',
  'Skills',
  'Experience',
  'Education',
  'Contact',
]

export const SECTION = {
  home: 0,
  about: 1,
  research: 2,
  software: 3,
  skills: 4,
  experience: 5,
  education: 6,
  contact: 7,
}

/** URL hashes (e.g. /#research) that open a given section directly. */
export const SECTION_HASHES = [
  'home',
  'about',
  'research',
  'software',
  'skills',
  'experience',
  'education',
  'contact',
]

/** Old links from before the academic/software split keep working. */
export const LEGACY_HASHES = { projects: SECTION.software, work: SECTION.software }

export function sectionHref(index) {
  return `/#${SECTION_HASHES[index] ?? 'home'}`
}

