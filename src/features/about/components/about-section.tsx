'use client';

import { CheckCircle2, Lightbulb, ShieldCheck, Sparkles } from 'lucide-react';
import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { Reveal } from '@/components/motion/reveal';
import { Stagger } from '@/components/motion/stagger';
import { profile } from '@/content';

const highlights = [
    {
        Icon: Sparkles,
        title: 'Frontend Architecture',
        description:
            'Architected reusable component libraries and design systems that power enterprise web apps.',
    },
    {
        Icon: CheckCircle2,
        title: 'Performance & SEO',
        description:
            'Improved Core Web Vitals, Lighthouse scores, and technical SEO across production apps.',
    },
    {
        Icon: ShieldCheck,
        title: 'Accessibility',
        description:
            'Built WCAG-compliant, keyboard-accessible interfaces with semantic HTML and ARIA.',
    },
    {
        Icon: Lightbulb,
        title: 'Mentorship',
        description:
            'Led frontend delivery in Agile teams, conducted code reviews, and mentored junior developers.',
    },
] as const;

export function AboutSection() {
    return (
        <section
            id="about"
            data-section="about"
            className="scroll-mt-28 py-16 sm:py-24"
        >
            <Container>
                <Reveal>
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                        About
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Engineer who ships scalable frontend
                    </h2>
                </Reveal>

                <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <Reveal>
                        <GlassCard className="p-6 sm:p-8">
                            <p className="text-base leading-8 text-foreground sm:text-lg">
                                {profile.summary}
                            </p>
                            <p className="mt-4 text-sm leading-7 text-muted-foreground">
                                Based in {profile.location}, available for senior frontend roles and
                                frontend lead positions.
                            </p>
                        </GlassCard>
                    </Reveal>

                    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" staggerDelay={0.06}>
                        {highlights.map(({ Icon, title, description }) => (
                            <GlassCard
                                key={title}
                                hoverable
                                className="p-5"
                            >
                                <div className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                                    <Icon aria-hidden="true" className="size-5" />
                                </div>
                                <h3 className="mt-3 text-base font-semibold text-foreground">
                                    {title}
                                </h3>
                                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                    {description}
                                </p>
                            </GlassCard>
                        ))}
                    </Stagger>
                </div>
            </Container>
        </section>
    );
}