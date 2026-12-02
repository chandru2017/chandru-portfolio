export type SkillIcon = {
    name: string;
    icon: string; // Iconify icon name (e.g., 'logos:react')
    className: string;
};

/**
 * Per-tech Iconify icons with brand colors — same color scheme as hero section.
 * Apple purple (#a855f7) used for Framer Motion and other purple-branded tech.
 */
export const SKILL_ICONS: readonly SkillIcon[] = [
    { name: 'React.js', icon: 'logos:react', className: 'border-cyan-400/50 bg-cyan-400/15 text-cyan-300' },
    { name: 'Next.js', icon: 'logos:nextjs-icon', className: 'border-white/40 bg-white/10 text-white' },
    { name: 'TypeScript', icon: 'logos:typescript-icon', className: 'border-blue-400/50 bg-blue-500/15 text-blue-200' },
    { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon', className: 'border-sky-300/50 bg-sky-400/15 text-sky-200' },
    { name: 'Redux Toolkit', icon: 'logos:redux', className: 'border-purple-400/50 bg-purple-500/15 text-purple-300' },
    {
        name: 'TanStack Query',
        icon: 'devicon:tanstack',
        className: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200',
    },
    { name: 'GraphQL', icon: 'logos:graphql', className: 'border-pink-500/50 bg-pink-500/15 text-pink-400' },
    {
        name: 'Apollo Client',
        icon: 'file-icons:apollo',
        className: 'border-slate-500/50 bg-slate-500/15 text-slate-300',
    },
    { name: 'shadcn/ui', icon: 'bxl:shadcn-ui', className: 'border-slate-400/50 bg-slate-800/15 text-slate-300' },
    {
        name: 'Framer Motion',
        icon: 'cib:framer',
        className: 'border-fuchsia-500/50 bg-fuchsia-500/15 text-fuchsia-400',
    },
    { name: 'Vitest', icon: 'devicon:vitest', className: 'border-red-500/50 bg-red-500/15 text-red-400' },
    {
        name: 'React Testing Library',
        icon: 'logos:testing-library',
        className: 'border-blue-500/50 bg-blue-500/15 text-blue-400',
    },
    {
        name: 'Node.js',
        icon: 'logos:nodejs-icon',
        className: 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400',
    },
    { name: 'Strapi CMS', icon: 'logos:strapi-icon', className: 'border-cyan-500/50 bg-cyan-500 text-cyan-400' },
    { name: 'Git', icon: 'bxl:git', className: 'border-orange-500/50 bg-orange-500/15 text-orange-400' },
    { name: 'GitHub', icon: 'akar-icons:github-fill', className: 'border-slate-700/50 bg-slate-800/15 text-slate-300' },
    { name: 'GitLab', icon: 'devicon:gitlab', className: 'border-orange-900/50 bg-orange-900/15 text-orange-400' },
    {
        name: 'CI/CD',
        icon: 'kineticons:github-actions-logo-duotone',
        className: 'border-yellow-400/50 bg-yellow-500/15 text-yellow-300',
    },
    { name: 'Vercel', icon: 'logos:vercel-icon', className: 'border-slate-800/50 bg-slate-800/15 text-slate-300' },
] as const;

export const getSkillIcon = (name: string): SkillIcon => {
    const found = SKILL_ICONS.find((s) => s.name === name);
    return found ?? { name, icon: 'logos:generic', className: 'border-slate-500/50 bg-slate-500/15 text-slate-300' };
};
