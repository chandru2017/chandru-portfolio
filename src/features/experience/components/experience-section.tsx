'use client';

import { BriefcaseBusiness, CheckCircle2, Code2, Sparkles } from 'lucide-react';
import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { Reveal } from '@/components/motion/reveal';
import { Stagger } from '@/components/motion/stagger';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { experience } from '@/content';
import { cn } from '@/lib/utils';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';

interface TimelineItemProps {
    item: (typeof experience)[0];
    index: number;
}

function TimelineItem({ item, index }: TimelineItemProps) {
    const isEven = index % 2 === 0;
    const reduceMotion = useReducedMotionPreference();
    const lineRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: lineRef,
        offset: ['start end', 'end start'],
    });
    const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <div className="relative flex gap-6 lg:gap-10">
            <div
                ref={lineRef}
                className="absolute top-0 left-1/2 hidden h-full w-0.5 -translate-x-1/2 lg:block"
                aria-hidden="true"
            >
                <motion.div
                    style={{
                        transformOrigin: 'top',
                        scaleY: reduceMotion ? 1 : lineScale,
                    }}
                    className="from-primary via-primary/50 h-full w-full rounded-full bg-gradient-to-b to-transparent"
                />
            </div>

            <div className={cn('relative flex-1', isEven ? 'lg:pr-10' : 'lg:pl-10')}>
                <div
                    className={cn(
                        'border-background bg-primary absolute top-0 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-4',
                        isEven ? 'left-1/2' : 'lg:right-1/2 lg:left-auto',
                    )}
                    aria-hidden="true"
                >
                    <BriefcaseBusiness className="text-primary-foreground size-4" />
                </div>

                <GlassCard
                    hoverable
                    className={cn(
                        'p-6',
                        isEven ? 'lg:mr-auto lg:max-w-[calc(50%-2.5rem)]' : 'lg:ml-auto lg:max-w-[calc(50%-2.5rem)]',
                    )}
                >
                    <div className="flex items-start gap-3">
                        <div className="bg-primary/10 shrink-0 rounded-lg p-2">
                            <Code2 className="text-primary size-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-2">
                                <h3 className="text-foreground text-lg font-semibold">{item.role}</h3>
                                {item.end === 'Present' && (
                                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                                        Present
                                    </span>
                                )}
                            </div>
                            <p className="text-primary mt-1 text-sm font-medium">{item.company}</p>
                            <p className="text-muted-foreground mt-1 text-sm">
                                {item.location} · {item.start} – {item.end}
                            </p>
                        </div>
                    </div>

                    <p className="text-muted-foreground mt-4 text-sm leading-7">{item.description}</p>

                    <ul className="mt-4 space-y-2" role="list">
                        {item.responsibilities.map((resp, respIndex) => (
                            <li key={respIndex} className="text-foreground flex gap-2 text-sm leading-6">
                                <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-500" aria-hidden="true" />
                                {resp}
                            </li>
                        ))}
                    </ul>

                    {item.achievements && item.achievements.length > 0 && (
                        <div className="mt-4">
                            <p className="text-primary mb-2 text-xs font-semibold tracking-wider uppercase">
                                Key achievements
                            </p>
                            <ul className="space-y-1.5" role="list">
                                {item.achievements.map((achievement, achIndex) => (
                                    <li key={achIndex} className="text-foreground flex gap-2 text-sm leading-6">
                                        <Sparkles className="mt-1 size-4 shrink-0 text-amber-500" aria-hidden="true" />
                                        <span className="font-medium">{achievement}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {item.tech && item.tech.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                            {item.tech.map((tech) => (
                                <span
                                    key={tech}
                                    className="border-border bg-background text-muted-foreground inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    )}
                </GlassCard>
            </div>
        </div>
    );
}

export function ExperienceSection() {
    return (
        <section id="experience" data-section="experience" className="scroll-mt-28 pb-16 sm:pb-24">
            <Container>
                <Reveal>
                    <p className="text-primary text-sm font-semibold tracking-widest uppercase">Experience</p>
                    <h2 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                        Professional journey
                    </h2>
                </Reveal>

                <Stagger className="mt-10" staggerDelay={0.1}>
                    {experience.map((item, index) => (
                        <TimelineItem key={`${item.company}-${item.role}`} item={item} index={index} />
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}
