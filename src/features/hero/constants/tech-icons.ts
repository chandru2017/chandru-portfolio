export type TechIcon = {
    name: string;
    icon: string; // Iconify icon name (e.g., 'logos:react')
    className: string;
    orbit: string;
    orbitSize: number; // percentage as number for calculations
};

export const TECH_ICONS: readonly TechIcon[] = [
    {
        name: 'React',
        icon: 'logos:react',
        className: 'border-cyan-400/50 bg-cyan-400/15 text-cyan-300',
        orbit: 'size-[78%]',
        orbitSize: 78,
    },
    {
        name: 'Next.js',
        icon: 'logos:nextjs-icon',
        className: 'border-white/40 bg-white/10 text-white',
        orbit: 'size-[78%]',
        orbitSize: 78,
    },
    {
        name: 'TypeScript',
        icon: 'logos:typescript-icon',
        className: 'border-blue-400/50 bg-blue-500/15 text-blue-200',
        orbit: 'size-[96%]',
        orbitSize: 96,
    },
    {
        name: 'Tailwind',
        icon: 'logos:tailwindcss-icon',
        className: 'border-sky-300/50 bg-sky-400/15 text-sky-200',
        orbit: 'size-[96%]',
        orbitSize: 96,
    },
    {
        name: 'TanStack',
        icon: 'devicon:tanstack',
        className: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200',
        orbit: 'size-[114%]',
        orbitSize: 114,
    },
    {
        name: 'Redux Toolkit',
        icon: 'logos:git-icon',
        className: 'border-orange-400/50 bg-orange-500/15 text-orange-200',
        orbit: 'size-[114%]',
        orbitSize: 114,
    },
] as const;

// 6 icons evenly spaced at 60° intervals: 0° (top), 60°, 120°, 180° (bottom), 240°, 300°
export const INITIAL_ANGLES = [0, 45, 90, 135, 225, 315]; // degrees, offset so first is at top
