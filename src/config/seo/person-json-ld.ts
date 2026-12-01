import { siteUrl } from './site';
import { profile } from '@/content/profile';

export const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    jobTitle: profile.role,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    sameAs: [profile.social.linkedin, profile.social.github],
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Coimbatore',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
    },
    knowsAbout: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'Tailwind CSS',
        'Redux Toolkit',
        'Web Performance',
        'Accessibility (WCAG)',
        'Frontend Architecture',
        'Design Systems',
    ],
    worksFor: {
        '@type': 'Organization',
        name: 'Freelance / Contract',
    },
} as const;
