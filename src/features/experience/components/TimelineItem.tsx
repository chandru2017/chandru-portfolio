'use client';

import { CheckCircle2, Code2 } from 'lucide-react';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import type { Experience } from '@/content/experience';
import { cn } from '@/lib/utils';

interface TimelineItemProps {
    item: Experience;
    index: number;
}

export const TimelineItem = ({ item, index }: TimelineItemProps) => {
    const isEven = index % 2 === 0;

    return (
        <div
            className={cn(
                'relative grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-4 lg:block',
                !isEven && 'lg:mt-20',
            )}
        >
            <span
                aria-hidden="true"
                className={cn(
                    'border-background ring-primary/50 relative z-10 col-start-1 row-start-1 mt-1 size-4 justify-self-center rounded-full border-[3px] bg-white shadow-[0_0_14px_rgba(168,85,247,0.7)] ring-2',
                    'lg:absolute lg:top-0 lg:mt-0',
                    isEven ? 'lg:-right-14' : 'lg:-left-14',
                )}
            />

            <GlassCard hoverable className="col-start-2 row-start-1 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                    <div className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg">
                        <Code2 aria-hidden="true" className="size-5" />
                    </div>
                    <div className="min-w-0">
                        <h3 className="text-foreground text-lg leading-snug font-semibold">{item.role}</h3>
                        {item.end === 'Present' && (
                            <span className="mt-1 inline-flex rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                                Present
                            </span>
                        )}
                        <p className="text-primary mt-1 text-sm font-medium">{item.company}</p>
                        <p className="text-muted-foreground mt-1 text-sm">
                            {item.location} · {item.start} – {item.end}
                        </p>
                    </div>
                </div>

                <p className="text-muted-foreground mt-4 text-sm leading-6 italic">{item.description}</p>

                <ul className="mt-4 space-y-3">
                    {item.responsibilities.map((responsibility, responsibilityIndex) => (
                        <li key={responsibility} className="text-foreground flex gap-2.5 text-sm leading-6">
                            <CheckCircle2
                                aria-hidden="true"
                                className={cn(
                                    'mt-1 size-4 shrink-0',
                                    responsibilityIndex % 2 === 0 ? 'text-emerald-500' : 'text-primary',
                                )}
                            />
                            <span>{responsibility}</span>
                        </li>
                    ))}
                </ul>

                {item.tech && item.tech.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${item.company} technologies`}>
                        {item.tech.map((tech) => (
                            <li
                                key={tech}
                                className="border-border bg-background text-muted-foreground inline-flex items-center rounded-full border px-2.5 py-1 text-xs"
                            >
                                {tech}
                            </li>
                        ))}
                    </ul>
                )}
            </GlassCard>
        </div>
    );
};
