export interface Experience {
    company: string;
    location: string;
    role: string;
    start: string;
    end: string; // 'Present' for current role
    logo: string; // 'Present' for current company logo
    description: string;
    responsibilities: readonly string[];
    achievements?: readonly string[];
    tech?: readonly string[];
}

export const experience: readonly Experience[] = [
    {
        company: 'Tartlabs',
        location: 'Coimbatore, Tamil Nadu',
        role: 'Senior Frontend Engineer and Frontend Lead',
        start: 'Sep 2017',
        end: 'Present',
        logo: '/logos/tartlabs-logo.png',
        description:
            'An AI-driven software development company specializing in enterprise-grade platforms, SaaS, and digital transformation solutions.',
        responsibilities: [
            'Designed and developed scalable enterprise web applications using React.js, Next.js, and TypeScript.',
            'Architected reusable component libraries and scalable frontend solutions to improve maintainability.',
            'Improved Core Web Vitals, Lighthouse scores, and application performance through lazy loading.',
            'Ensured Web Accessibility (WCAG 2.1 AA) compliance using semantic HTML, ARIA, and best practices.',
        ],
        achievements: [
            'Delivered 5+ enterprise applications, SaaS platforms, and corporate websites.',
            'Created 100+ responsive web pages.',
            'Built 100+ reusable UI components.',
            'Improved Google Lighthouse scores from 60 to 94.',
            'Reduced page load time by approximately 35%.',
            'Applied enterprise-level SEO and Accessibility across one application.',
        ],
        tech: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Redux Toolkit', 'TanStack Query'],
    },
    {
        company: 'Nano Nino',
        location: 'Coimbatore, Tamil Nadu',
        role: 'Web Developer',
        start: 'Mar 2015',
        end: 'Aug 2017',
        logo: '/logos/nano-nino-logo.png',
        description:
            'A web application development agency building responsive interfaces and dynamic, custom solutions.',
        responsibilities: [
            'Developed responsive web pages and user interfaces using HTML5, CSS3, Bootstrap, and AngularJS.',
            'Implemented dynamic features using AngularJS, PHP, and MySQL, integrating with backend logic.',
            'Maintained website layouts for cross-browser compatibility, responsiveness, and usability.',
            'Collaborated with team members to deliver features aligned with client requirements and specifications.',
        ],
        tech: ['HTML5', 'CSS3', 'Bootstrap', 'AngularJS', 'PHP', 'MySQL'],
    },
] as const;
