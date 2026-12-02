'use client';

import { Container } from '@/components/layout/Container';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { GraduationCap, Calendar } from 'lucide-react';
import { education } from '@/content';

export const EducationSection = () => {
    return (
        <section id="education" data-section="education" className="scroll-mt-28 pb-16 sm:pb-24">
            <Container>
                <Reveal>
                    <p className="text-primary text-sm font-semibold tracking-widest uppercase">Education</p>
                    <h2 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                        Academic background
                    </h2>
                </Reveal>

                <Stagger className="mt-10 grid gap-6 md:grid-cols-2" staggerDelay={0.1}>
                    {education.map((edu) => (
                        <GlassCard key={`${edu.institution}-${edu.degree}`} hoverable className="p-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-primary/10 shrink-0 rounded-lg p-3">
                                    <GraduationCap className="text-primary size-6" aria-hidden="true" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-foreground text-lg font-semibold">{edu.degree}</h3>
                                    <p className="text-primary mt-1 text-sm font-medium">{edu.institution}</p>
                                    <div className="text-muted-foreground mt-2 flex flex-wrap items-center gap-4 text-sm">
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
};
