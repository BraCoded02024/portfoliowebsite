/**
 * Academic & research content — edit here, no component changes needed.
 *
 * Honesty rules for this file:
 *  - Only list outputs that exist. There are no peer-reviewed publications yet.
 *  - Keep "completed research", "engineering projects" and "research interests" separate.
 *  - Never add employee credentials, names, or confidential company details.
 */

export const academicPositioning =
  'My research interests lie at the intersection of Human-Centred Cybersecurity, Privacy Engineering, and Software Engineering. I am particularly interested in understanding how human behaviour, trust, authentication mechanisms, and software design influence the security and privacy of digital systems.'

export const researchInterests = [
  'Human-Centred Cybersecurity',
  'Privacy Engineering',
  'Human Factors in Cybersecurity',
  'Social Engineering and Phishing Resistance',
  'Usable Security and Authentication',
  'Biometric Privacy',
  'Secure Software Engineering',
  'Developer Security and Software Supply Chains',
]

export const education = {
  degree: 'BSc Information Technology',
  institution: 'University of Energy and Natural Resources, Sunyani',
  honours: 'First Class Honours',
  fgpa: '3.60 / 4.00',
  graduation: '13 December 2025',
  coursework: [
    'Software Engineering',
    'Algorithms',
    'Computer Networks',
    'Database Systems',
    'Human-Computer Interaction',
    'Data Privacy and Security',
    'Digital Forensics',
  ],
}

/**
 * Academic CV. Put the PDF in /public and set `available: true`.
 * Until then the site shows "available on request" instead of a dead download link.
 */
export const academicCv = {
  path: '/Bernard_Owusu_Academic_CV.pdf',
  available: false,
}

/** Research projects, grouped by what they honestly are. */
export const researchProjects = [
  {
    id: 'beyond-the-firewall',
    kind: 'Completed research',
    title:
      'Beyond the Firewall: How Human Trust Became the Largest Attack Surface in the Modern Developer Ecosystem',
    summary:
      'An independently conceptualised and led cybersecurity awareness investigation, including an authorised internal phishing-awareness simulation conducted with HR approval.',
    tags: ['Phishing resistance', 'Human factors', 'Developer security'],
    href: '/research/beyond-the-firewall',
  },
  {
    id: 'presence',
    kind: 'Engineering project with research relevance',
    title: 'Presence',
    summary:
      'A biometric identity-management system built around computer vision. It is a software engineering project, not a completed study, but it raises the biometric privacy and identity questions behind my research interests.',
    tags: ['Biometric privacy', 'Identity management', 'Computer vision'],
    href: null,
    linkLabel: 'See it under Software Engineering',
    linkSection: 'software',
  },
]

/** Outputs that actually exist. Add real papers here when they are published. */
export const researchOutputs = [
  {
    id: 'btf-presentation',
    type: 'Presentation',
    title: 'Beyond the Firewall — original presentation',
    note: 'Slide deck for the awareness investigation. A team contributor prepared the historical cyberattack case-study section.',
    href: '/research/beyond-the-firewall',
  },
]

export const publicationsNote =
  'No peer-reviewed publications are listed yet. This page will list papers only after they exist; until then, research outputs are presentations and project write-ups.'

/** Beyond the Firewall — case study page content. */
export const beyondTheFirewall = {
  slug: 'beyond-the-firewall',
  title:
    'Beyond the Firewall: How Human Trust Became the Largest Attack Surface in the Modern Developer Ecosystem',
  shortTitle: 'Beyond the Firewall',
  status: 'Completed awareness investigation',
  /** Place the original PDF here (inside /public/research). */
  pdfPath: '/research/beyond-the-firewall.pdf',
  description:
    'An independently led cybersecurity awareness investigation with an authorised internal phishing-awareness simulation, examining human trust as an attack surface in the developer ecosystem.',

  overview:
    'Beyond the Firewall is a cybersecurity awareness investigation that looks at how human trust — in emails, links, login pages and familiar tools — has become one of the largest attack surfaces in the modern developer ecosystem. It combined a review of historical cyberattacks with an authorised internal phishing-awareness simulation run with HR approval. I conceptualised and led the work independently, and a team contributor prepared the historical cyberattack case-study section of the presentation.',

  motivation: [
    'Technical controls such as firewalls and filters do not stop a person who has been convinced to trust the wrong message.',
    'Developers and technical staff hold access to code, infrastructure and credentials, so one misplaced act of trust can reach well beyond a single account.',
    'Awareness work is more useful when it is grounded in what people actually do, not only in what policies say they should do.',
  ],

  objectives: [
    'Explain why human trust is a primary attack surface in the developer ecosystem, using documented historical attacks.',
    'Observe, in an authorised and controlled way, how staff respond to a realistic phishing attempt.',
    'Turn those observations into practical, human-centred recommendations for reducing risk.',
  ],

  approach: [
    {
      title: 'Historical case-study review',
      body: 'Documented cyberattacks were reviewed to show how social engineering and misplaced trust have been used against technical ecosystems. This section of the presentation was prepared by a team contributor.',
    },
    {
      title: 'Authorised internal simulation',
      body: 'A phishing-awareness simulation was run inside the organisation with HR approval, to observe real behaviour in a controlled way rather than relying on assumptions.',
    },
    {
      title: 'Analysis and recommendations',
      body: 'Recorded counts were reviewed alongside the historical cases to draw security implications and recommendations.',
    },
  ],

  simulation:
    'The simulation was an internal, authorised phishing-awareness exercise approved by HR. Its purpose was awareness and learning, not discipline. Only counts of actions were recorded. No employee credentials, identities or confidential company details are published on this site.',

  /** Figures exactly as reported in the original presentation. Do not add totals. */
  observations: [
    { value: '8', label: 'Link clicks', note: 'Recipients who opened the simulated link.' },
    { value: '2', label: 'Login attempts', note: 'Recipients who attempted to log in on the simulated page.' },
    { value: '2', label: 'Credential entries', note: 'Recipients who entered credentials. None are stored or shown.' },
    { value: '25%', label: 'Reported percentage', note: 'As reported in the original presentation.' },
  ],

  results:
    'The original presentation reported 8 link clicks, 2 login attempts, 2 credential entries and a reported percentage of 25%. These are the recorded figures from this one simulation. They are shown as reported; the total number of recipients is not stated here, and no population-wide susceptibility rate is claimed.',

  implications: [
    'Even a small number of clicks can progress to credential entry, so the click is the point to design around.',
    'Credential entry on a convincing page shows that familiarity and urgency can outweigh caution, even for technical staff.',
    'Reporting behaviour matters as much as avoidance: a quick report can limit the damage when someone does click.',
    'Because developer accounts often reach code, pipelines and secrets, phishing is also a software supply-chain concern.',
  ],

  recommendations: [
    'Use phishing-resistant authentication (for example passkeys or hardware security keys) so a stolen password alone is not enough.',
    'Make reporting suspicious messages fast, visible and blame-free.',
    'Run short, scenario-based awareness exercises regularly instead of a single annual session.',
    'Limit what any one developer account can reach, and protect secrets and release pipelines with additional checks.',
    'Share simulation results as learning, not as a ranking of individuals.',
  ],

  limitations: [
    'One organisation and one simulation, so the results cannot be generalised to other teams or to the wider population.',
    'The total number of recipients is not stated here, so no susceptibility rate is calculated or claimed.',
    'Counts of actions only; the work did not examine why individuals acted as they did.',
    'This was an authorised organisational awareness exercise, not a peer-reviewed study, and no formal academic ethics review is claimed.',
  ],

  contribution: [
    'Independently conceptualised the investigation and led it from start to finish.',
    'Planned and carried out the authorised phishing-awareness simulation with HR approval.',
    'Analysed the recorded observations and wrote the security implications and recommendations.',
    'Invited a team contributor, who prepared the historical cyberattack case-study section of the presentation.',
  ],
}
