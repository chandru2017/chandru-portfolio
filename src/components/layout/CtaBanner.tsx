'use client';

import { cn } from '@/lib/utils';
import { ArrowRight, Calendar, Mail } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { interviewCta, profile } from '@/content';
import { useAppDispatch } from '@/store/hooks';
import { setSchedulerOpen } from '@/store/ui-slice';

// Pre-compute mailto href to avoid hydration mismatch
const MAILTO_HREF = `mailto:${profile.email}?subject=${encodeURIComponent('Interview Request')}&body=${encodeURIComponent(`Hi ${profile.fullName},\n\nI'd like to schedule an interview.`)}`;
const EXPERIENCE_STAT = profile.stats[0];

export const CtaBanner = () => {
    const dispatch = useAppDispatch();

    const handleOpenScheduler = () => {
        dispatch(setSchedulerOpen(true));
    };

    return (
        <section className="pb-16 md:pb-20" aria-labelledby="cta-heading">
            <Container>
                <GlassCard
                    className={cn(
                        'border-primary/15 bg-primary/[0.025] dark:border-primary/20 dark:bg-primary/[0.05] relative overflow-hidden p-7 sm:p-9 md:p-12',
                    )}
                >
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
                        <div className="max-w-2xl">
                            <h2
                                id="cta-heading"
                                className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
                            >
                                {interviewCta.heading}
                            </h2>
                            <p className="text-muted-foreground mt-4 max-w-xl text-base leading-7 sm:text-lg">
                                {interviewCta.description}
                            </p>
                        </div>

                        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:shrink-0">
                            <button
                                onClick={handleOpenScheduler}
                                className={cn(
                                    'group bg-primary text-primary-foreground inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold sm:text-base',
                                    'hover:bg-primary/90 transition-colors duration-200',
                                    'focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
                                )}
                                aria-label="Open interview scheduler"
                            >
                                <Calendar className="size-5" aria-hidden="true" />
                                <span>{interviewCta.scheduleLabel}</span>
                                <ArrowRight className="size-5" aria-hidden="true" />
                            </button>

                            <a
                                href={MAILTO_HREF}
                                className={cn(
                                    'border-border bg-background/40 text-foreground hover:border-primary/40 hover:bg-primary/5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition-colors duration-200 sm:text-base',
                                    'focus-visible:ring-ring focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
                                )}
                                aria-label="Email to schedule interview"
                            >
                                <Mail className="size-5" aria-hidden="true" />
                                <span>{interviewCta.emailLabel}</span>
                            </a>
                        </div>
                    </div>

                    <div className="text-muted-foreground border-border/60 mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t pt-6 text-sm sm:mt-10 sm:pt-7">
                        <div className="flex items-center gap-2.5">
                            <span className="bg-primary relative flex size-2 rounded-full" aria-hidden="true">
                                <span className="bg-primary/40 absolute -inset-1 rounded-full" />
                            </span>
                            <span>{profile.availability}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <span className="bg-border size-1.5 rounded-full" aria-hidden="true" />
                            <span>{interviewCta.workPreference}</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <span className="bg-border size-1.5 rounded-full" aria-hidden="true" />
                            <span>
                                {EXPERIENCE_STAT.value}
                                {EXPERIENCE_STAT.suffix} {EXPERIENCE_STAT.label.toLowerCase()}
                            </span>
                        </div>
                    </div>
                </GlassCard>
            </Container>
        </section>
    );
};
