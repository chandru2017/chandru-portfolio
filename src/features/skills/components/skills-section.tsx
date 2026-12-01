'use client';

import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { Stagger } from '@/components/motion/stagger';
import { Marquee } from '@/components/motion/marquee';
import { coreTech, skillGroups } from '@/content';

export function SkillsSection() {
    return (
        <section id="skills" data-section="skills" className="scroll-mt-28 pb-16 sm:pb-24">
            <Container>
                <Stagger staggerDelay={0.06} className="max-w-2xl">
                    <p className="text-primary text-sm font-semibold tracking-widest uppercase">Skills</p>
                    <h2 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                        Technologies & expertise
                    </h2>
                </Stagger>

                <Stagger
                    className="mt-10 columns-1 gap-6 md:columns-2 lg:columns-3"
                    itemClassName="mb-6 break-inside-avoid"
                    staggerDelay={0.08}
                >
                    {skillGroups.map((group) => (
                        <GlassCard key={group.title} hoverable className="p-6">
                            <h3 className="text-primary text-sm font-semibold tracking-widest uppercase">
                                {group.title}
                            </h3>
                            <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                                {group.items.map((item) => (
                                    <li
                                        key={item}
                                        className="border-border bg-background text-foreground inline-flex items-center rounded-full border px-3 py-1 text-sm"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </GlassCard>
                    ))}
                </Stagger>

                <Stagger className="mt-16" delay={0.3}>
                    <h3 className="text-primary mb-4 text-sm font-semibold tracking-widest uppercase">Core tech</h3>
                    <Marquee label="Core technologies" duration={30} className="overflow-hidden">
                        {coreTech.map((tech) => (
                            <span
                                key={tech}
                                className="border-border bg-background text-foreground inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium whitespace-nowrap"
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
