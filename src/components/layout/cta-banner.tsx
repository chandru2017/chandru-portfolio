'use client';

import { cn } from '@/lib/utils';
import { ArrowRight, Calendar, Mail, Sparkles } from 'lucide-react';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { useAppDispatch } from '@/store/hooks';
import { setSchedulerOpen } from '@/store/ui-slice';

// Pre-compute mailto href to avoid hydration mismatch
const MAILTO_HREF = `mailto:chandramsc4@gmail.com?subject=${encodeURIComponent('Interview Request')}&body=${encodeURIComponent("Hi Chandrasekaran,\n\nI'd like to schedule an interview.")}`;

export const CtaBanner = () => {
    const dispatch = useAppDispatch();

    const handleOpenScheduler = () => {
        dispatch(setSchedulerOpen(true));
    };

    return (
        <section className="relative py-16 md:py-20" aria-labelledby="cta-heading">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <GlassCard
                    className={cn(
                        'relative overflow-hidden p-8 md:p-12',
                        'from-primary/5 via-background to-accent/5 bg-gradient-to-br',
                        'dark:from-primary/10 dark:via-background dark:to-accent/10',
                        'border-primary/10 dark:border-primary/20',
                    )}
                >
                    {/* Decorative elements */}
                    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
                        <div className="bg-primary/10 absolute top-0 right-0 h-72 w-72 rounded-full blur-3xl md:h-96 md:w-96" />
                        <div className="bg-accent/10 absolute bottom-0 left-0 h-72 w-72 rounded-full blur-3xl md:h-96 md:w-96" />
                    </div>

                    <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:gap-8">
                        <div className="flex-1 text-center md:text-left">
                            <div className="bg-primary/10 text-primary mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
                                <Sparkles className="size-3.5" aria-hidden="true" />
                                <span>Open for opportunities</span>
                            </div>
                            <h2
                                id="cta-heading"
                                className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
                            >
                                Let&apos;s Schedule an Interview
                            </h2>
                            <p className="text-muted-foreground mx-auto mt-4 max-w-xl text-lg md:mx-0">
                                I&apos;m currently available for new roles and exciting projects. Book a time to chat
                                about how I can contribute to your team.
                            </p>
                        </div>

                        <div className="flex w-full flex-shrink-0 flex-col items-center justify-center gap-4 sm:flex-row md:w-auto">
                            <button
                                onClick={handleOpenScheduler}
                                className={cn(
                                    'group bg-primary text-primary-foreground inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-semibold',
                                    'transition-all duration-200',
                                    'hover:bg-primary/90 hover:shadow-primary/25 hover:shadow-lg',
                                    'focus-visible:ring-primary/40 focus-visible:ring-4 focus-visible:outline-none',
                                    'active:scale-[0.98]',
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
                                href={MAILTO_HREF}
                                className={cn(
                                    'border-primary text-primary inline-flex items-center justify-center gap-2 rounded-xl border-2 px-8 py-4 text-base font-semibold',
                                    'transition-all duration-200',
                                    'hover:bg-primary/5 hover:shadow-primary/10 hover:shadow-lg',
                                    'focus-visible:ring-primary/40 focus-visible:ring-4 focus-visible:outline-none',
                                    'active:scale-[0.98]',
                                )}
                                aria-label="Email to schedule interview"
                            >
                                <Mail className="size-5" aria-hidden="true" />
                                <span>Email Instead</span>
                            </a>
                        </div>
                    </div>

                    {/* Trust indicators */}
                    <div className="text-muted-foreground border-border/30 mt-12 flex flex-wrap items-center justify-center gap-6 border-t pt-8 text-sm">
                        <div className="flex items-center gap-2">
                            <Calendar className="text-primary/70 size-4" aria-hidden="true" />
                            <span>Available immediately</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-green-500" aria-hidden="true" />
                            <span>Open to remote & relocation</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Sparkles className="text-primary/70 size-4" aria-hidden="true" />
                            <span>11+ years experience</span>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </section>
    );
};
