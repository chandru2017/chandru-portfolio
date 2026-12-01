'use client';

// import { Zap, FileText, Award } from 'lucide-react';
import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { Reveal } from '@/components/motion/reveal';
import { experience } from '@/content/experience';
import Image from 'next/image';
import { Icon } from '@iconify/react';

const impactMetrics = [
    { label: 'Lighthouse score', value: '60→94', icon: 'tabler:medal' },
    { label: 'Page load reduction', value: '~35%', icon: 'tabler:bolt' },
    { label: 'Responsive pages', value: '100+', icon: 'tabler:device-mobile' },
    { label: 'Accessibility', value: 'WCAG 2.1 AA', icon: 'tabler:accessible' },
] as const;

export const AboutSection = () => {
    return (
        <section id="about" data-section="about" className="scroll-mt-28 py-16 sm:py-24">
            <Container>
                <Reveal>
                    <p className="text-primary text-sm font-semibold tracking-widest uppercase">About</p>
                    <h2 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                        Engineer who ships scalable frontend
                    </h2>
                </Reveal>

                {/* Concise intro paragraph */}
                <div className="text-foreground mt-6 text-lg leading-relaxed sm:text-base">
                    <span className="font-medium">
                        Senior Frontend Engineer with 11+ years of experience building scalable web applications
                    </span>{' '}
                    and leading UI teams. Skilled in React.js, Next.js, and TypeScript with a proven track record of
                    delivering enterprise-grade platforms.
                </div>

                {/* Career timeline */}
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {experience.map((exp, index) => (
                        <Reveal key={exp.company} delay={index * 0.05}>
                            <GlassCard className="group hover:border-primary/30 hover:shadow-primary/10 dark:hover:shadow-primary/20 h-full p-6 transition-all duration-300 hover:shadow-lg">
                                <div className="flex items-start gap-3">
                                    <div className="bg-primary/10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded">
                                        <Image
                                            src={exp.logo}
                                            alt={`${exp.company} logo`}
                                            width={32}
                                            height={32}
                                            className="object-contain"
                                        />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-foreground text-lg font-semibold tracking-tight">
                                            {exp.company} ({exp.start}–{exp.end})
                                        </h3>
                                        <p className="text-muted-foreground mt-1 text-sm">
                                            {exp.role} — {exp.location}
                                        </p>
                                        <p className="text-muted-foreground mt-2 text-sm leading-6">
                                            {exp.description}
                                        </p>
                                    </div>
                                </div>
                            </GlassCard>
                        </Reveal>
                    ))}
                </div>

                {/* Proof / impact area */}
                <div className="border-border-foreground/20 mt-8 border-t pt-8">
                    <Reveal>
                        <div className="relative">
                            <div
                                aria-hidden="true"
                                className="from-primary/30 to-primary/20 pointer-events-none absolute inset-x-8 -bottom-10 h-32 rounded-full bg-gradient-to-r via-cyan-400/20 blur-3xl"
                            />
                            <GlassCard className="relative p-6 sm:p-8">
                                <p className="text-muted-foreground text-sm font-medium tracking-widest uppercase">
                                    Proof &amp; Impact
                                </p>
                                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                    {impactMetrics.map(({ label, value, icon }) => (
                                        <div
                                            key={label}
                                            className="group hover:border-primary/40 relative flex justify-start gap-4 overflow-hidden rounded-xl border border-black/5 bg-black/[0.03] p-4 text-center transition-colors dark:border-white/10 dark:bg-white/5"
                                        >
                                            <div className="bg-primary/10 text-primary shadow-primary/20 relative flex size-9 items-center justify-center rounded-lg shadow-sm">
                                                <Icon icon={icon} aria-hidden="true" className="size-7" />
                                            </div>
                                            <div className="flex flex-col items-start justify-start gap-2">
                                                <p className="text-foreground relative text-2xl font-extrabold tracking-tight sm:text-[28px]">
                                                    {value}
                                                </p>
                                                <p className="text-muted-foreground relative text-xs font-medium">
                                                    {label}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        </div>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
};
