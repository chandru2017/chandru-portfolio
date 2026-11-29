'use client';

import { cn } from '@/lib/utils';
import { ArrowRight, Calendar, Mail, Sparkles } from 'lucide-react';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { useAppDispatch } from '@/store/hooks';
import { setSchedulerOpen } from '@/store/ui-slice';

export function CtaBanner() {
    const dispatch = useAppDispatch();

    const handleOpenScheduler = () => {
        dispatch(setSchedulerOpen(true));
    };

    return (
        <section
            className="relative py-16 md:py-20"
            aria-labelledby="cta-heading"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <GlassCard
                    className={cn(
                        'relative overflow-hidden p-8 md:p-12',
                        'bg-gradient-to-br from-primary/5 via-background to-accent/5',
                        'dark:from-primary/10 dark:via-background dark:to-accent/10',
                        'border-primary/10 dark:border-primary/20'
                    )}
                >
                    {/* Decorative elements */}
                    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
                        <div className="absolute top-0 right-0 h-72 w-72 md:h-96 md:w-96 rounded-full bg-primary/10 blur-3xl" />
                        <div className="absolute bottom-0 left-0 h-72 w-72 md:h-96 md:w-96 rounded-full bg-accent/10 blur-3xl" />
                    </div>

                    <div className="relative flex flex-col items-center text-center gap-6 md:flex-row md:items-center md:justify-between md:gap-8">
                        <div className="flex-1 text-center md:text-left">
                            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
                                <Sparkles className="size-3.5" aria-hidden="true" />
                                <span>Open for opportunities</span>
                            </div>
                            <h2
                                id="cta-heading"
                                className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground"
                            >
                                Let&apos;s Schedule an Interview
                            </h2>
                            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
                                I&apos;m currently available for new roles and exciting projects.
                                Book a time to chat about how I can contribute to your team.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full md:w-auto flex-shrink-0">
                            <button
                                onClick={handleOpenScheduler}
                                className={cn(
                                    'group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground',
                                    'transition-all duration-200',
                                    'hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25',
                                    'focus-visible:ring-4 focus-visible:ring-primary/40 focus-visible:outline-none',
                                    'active:scale-[0.98]'
                                )}
                                aria-label="Open interview scheduler"
                            >
                                <Calendar className="size-5" aria-hidden="true" />
                                <span>Schedule Interview</span>
                                <ArrowRight
                                    className="size-5 transition-transform group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </button>

                            <a
                                href={`mailto:chandramsc4@gmail.com?subject=${encodeURIComponent('Interview Request')}&body=${encodeURIComponent('Hi Chandrasekaran,\n\nI\'d like to schedule an interview.')}`}
                                className={cn(
                                    'inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary px-8 py-4 text-base font-semibold text-primary',
                                    'transition-all duration-200',
                                    'hover:bg-primary/5 hover:shadow-lg hover:shadow-primary/10',
                                    'focus-visible:ring-4 focus-visible:ring-primary/40 focus-visible:outline-none',
                                    'active:scale-[0.98]'
                                )}
                                aria-label="Email to schedule interview"
                            >
                                <Mail className="size-5" aria-hidden="true" />
                                <span>Email Instead</span>
                            </a>
                        </div>
                    </div>

                    {/* Trust indicators */}
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground border-t border-border/30 pt-8">
                        <div className="flex items-center gap-2">
                            <Calendar className="size-4 text-primary/70" aria-hidden="true" />
                            <span>Available immediately</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-green-500" aria-hidden="true" />
                            <span>Open to remote & relocation</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Sparkles className="size-4 text-primary/70" aria-hidden="true" />
                            <span>11+ years experience</span>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </section>
    );
}