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
                className="hidden absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 lg:block"
                aria-hidden="true"
            >
                <motion.div
                    style={{
                        transformOrigin: 'top',
                        scaleY: reduceMotion ? 1 : lineScale,
                    }}
                    className="h-full w-full rounded-full bg-gradient-to-b from-primary via-primary/50 to-transparent"
                />
            </div>

            <div className={cn(
                'relative flex-1',
                isEven ? 'lg:pr-10' : 'lg:pl-10'
            )}>
                <div
                    className={cn(
                        'absolute top-0 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-background bg-primary',
                        isEven ? 'left-1/2' : 'lg:left-auto lg:right-1/2'
                    )}
                    aria-hidden="true"
                >
                    <BriefcaseBusiness className="size-4 text-primary-foreground" />
                </div>

                <GlassCard
                    hoverable
                    className={cn(
                        'p-6',
                        isEven ? 'lg:max-w-[calc(50%-2.5rem)] lg:mr-auto' : 'lg:max-w-[calc(50%-2.5rem)] lg:ml-auto'
                    )}
                >
                    <div className="flex items-start gap-3">
                        <div className="shrink-0 rounded-lg bg-primary/10 p-2">
                            <Code2 className="size-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-baseline gap-2">
                                <h3 className="text-lg font-semibold text-foreground">{item.role}</h3>
                                {item.end === 'Present' && (
                                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                                        Present
                                    </span>
                                )}
                            </div>
                            <p className="mt-1 text-sm font-medium text-primary">{item.company}</p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {item.location} · {item.start} – {item.end}
                            </p>
                        </div>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.description}</p>

                    <ul className="mt-4 space-y-2" role="list">
                        {item.responsibilities.map((resp, respIndex) => (
                            <li key={respIndex} className="flex gap-2 text-sm leading-6 text-foreground">
                                <CheckCircle2 className="shrink-0 mt-1 size-4 text-emerald-500" aria-hidden="true" />
                                {resp}
                            </li>
                        ))}
                    </ul>

                    {item.achievements && item.achievements.length > 0 && (
                        <div className="mt-4">
                            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                                Key achievements
                            </p>
                            <ul className="space-y-1.5" role="list">
                                {item.achievements.map((achievement, achIndex) => (
                                    <li key={achIndex} className="flex gap-2 text-sm leading-6 text-foreground">
                                        <Sparkles className="shrink-0 mt-1 size-4 text-amber-500" aria-hidden="true" />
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
                                    className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted-foreground"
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
        <section
            id="experience"
            data-section="experience"
            className="scroll-mt-28 py-16 sm:py-24"
        >
            <Container>
                <Reveal>
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                        Experience
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Professional journey
                    </h2>
                </Reveal>

                <Stagger className="mt-10" staggerDelay={0.1}>
                    {experience.map((item, index) => (
                        <TimelineItem
                            key={`${item.company}-${item.role}`}
                            item={item}
                            index={index}
                        />
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}