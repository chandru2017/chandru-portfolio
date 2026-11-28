'use client';

import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { Stagger } from '@/components/motion/stagger';
import { Marquee } from '@/components/motion/marquee';
import { skillGroups } from '@/content';

const coreTech = [
    'React.js',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Redux Toolkit',
    'TanStack Query',
    'GraphQL',
    'Apollo Client',
    'shadcn/ui',
    'Framer Motion',
    'Vitest',
    'React Testing Library',
    'Node.js',
    'Strapi CMS',
    'Git',
    'GitHub',
    'GitLab',
    'CI/CD',
    'Docker',
    'AWS',
    'Vercel',
] as const;

export function SkillsSection() {
    return (
        <section
            id="skills"
            data-section="skills"
            className="scroll-mt-28 py-16 sm:py-24"
        >
            <Container>
                <Stagger staggerDelay={0.06} className="max-w-2xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                        Skills
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Technologies & expertise
                    </h2>
                </Stagger>

                <Stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
                    {skillGroups.map((group) => (
                        <GlassCard
                            key={group.title}
                            hoverable
                            className="p-6"
                        >
                            <h3 className="text-sm font-semibold uppercase tracking-widest text-primary">
                                {group.title}
                            </h3>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <span
                                        key={item}
                                        className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-sm text-foreground transition-colors hover:bg-muted hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </GlassCard>
                    ))}
                </Stagger>

                <Stagger className="mt-16" delay={0.3}>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
                        Core tech
                    </h3>
                    <Marquee
                        label="Core technologies"
                        duration={30}
                        className="overflow-hidden"
                    >
                        {coreTech.map((tech) => (
                            <span
                                key={tech}
                                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-foreground whitespace-nowrap"
                            >
                                {tech}
                            </span>
                        ))}
                    </Marquee>
                </Stagger>
            </Container>
        </section>
    );
}