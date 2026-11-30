export const profile = {
  name: 'Chandra',
  fullName: 'Chandrasekaran',
  firstName: 'Chandra',
  lastName: 'Sekaran',
  role: 'Senior Frontend Engineer',
  headline: 'Senior Frontend Engineer & Frontend Lead',
  tagline: '11+ years of frontend development | 6+ years React & Next.js',
  availability: 'Immediate Joiner',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'chandramsc4@gmail.com',
  phone: '+91-9524775844',
  summary:
'11+ years frontend development · 6+ years React & Next.js · Building scalable apps and leading UI teams',
  social: {
    linkedin: 'https://www.linkedin.com/in/chandrasekaran-a-144517141',
    // TODO: resume says "chandru2017 (chandru17.project)". Confirm the correct GitHub username.
    github: 'https://github.com/chandru2017',
  },
  resumeUrl: '/Chandrasekaran-frontend-eng.pdf', // TODO: copy the PDF into /public
  stats: [
    { label: 'Years of experience', value: 11, suffix: '+' },
    { label: 'Years in React & Next.js', value: 6, suffix: '+' },
    { label: 'Enterprise apps delivered', value: 5, suffix: '+' },
    { label: 'Reusable UI components', value: 100, suffix: '+' },
  ],
} as const;

export type Profile = typeof profile;


