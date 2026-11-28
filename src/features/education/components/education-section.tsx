'use client';

import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { Reveal } from '@/components/motion/reveal';
import { Stagger } from '@/components/motion/stagger';
import { GraduationCap, Calendar } from 'lucide-react';
import { education } from '@/content';

export function EducationSection() {
    return (
        <section
            id="education"
            data-section="education"
            className="scroll-mt-28 py-16 sm:py-24"
        >
            <Container>
                <Reveal>
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                        Education
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Academic background
                    </h2>
                </Reveal>

                <Stagger className="mt-10 grid gap-6" staggerDelay={0.1}>
                    {education.map((edu) => (
                        <GlassCard
                            key={`${edu.institution}-${edu.degree}`}
                            hoverable
                            className="p-6"
                        >
                            <div className="flex items-start gap-4">
                                <div className="shrink-0 rounded-lg bg-primary/10 p-3">
                                    <GraduationCap className="size-6 text-primary" aria-hidden="true" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-lg font-semibold text-foreground">{edu.degree}</h3>
                                    <p className="mt-1 text-sm font-medium text-primary">{edu.institution}</p>
                                    <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar className="size-4" aria-hidden="true" />
                                            {edu.start} – {edu.end}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}