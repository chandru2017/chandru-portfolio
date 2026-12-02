export interface Project {
    slug: string;
    title: string;
    type: 'Internal' | 'Client';
    role: string;
    url: string;
    description?: string;
    tech: readonly string[];
    image?: string;
    featured: boolean;
}

export const projects: readonly Project[] = [
    {
        slug: 'tartlabs-website',
        title: 'Official Tart Labs Corporate Website',
        type: 'Internal',
        role: 'Senior Frontend Engineer',
        url: 'https://www.tartlabs.com',
        description: 'Corporate website built with Next.js and Strapi CMS for SSR and SSG.',
        image: '/project-featured/ai-powered-software-development-company.jpg',
        tech: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Strapi CMS', 'SSR', 'SSG', 'Zustand'],
        featured: true,
    },
    {
        slug: 'archer-review',
        title: 'Archer Review',
        type: 'Client',
        role: 'Frontend Team Lead',
        url: 'https://www.archerreview.com',
        description: 'Exam prep for nursing and medical students, including NCLEX and USMLE.',
        image: '/project-featured/archerreview-home.png',
        tech: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Material UI', 'Monorepo', 'REST APIs', 'Redux'],
        featured: true,
    },
] as const;
