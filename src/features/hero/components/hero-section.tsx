'use client';

import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Code2, Download, MapPin } from 'lucide-react';
import Image from 'next/image';
import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { Badge } from '@/components/ui/badge';
import { TextReveal } from '@/components/motion/text-reveal';
import { Parallax } from '@/components/motion/parallax';
import { Magnetic } from '@/components/motion/magnetic';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';
import { profile } from '@/content';
import { scheduleInterviewHref } from '@/lib/contact';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

function CountUpStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.4 });
    const [display, setDisplay] = useState(0);
    const reduceMotion = useReducedMotionPreference();

    useEffect(() => {
        if (!isInView) return;
        if (reduceMotion) {
            requestAnimationFrame(() => setDisplay(value));
            return;
        }
        let frame = 0;
        const totalFrames = 60;
        const step = () => {
            frame++;
            const progress = frame / totalFrames;
            setDisplay(Math.round(value * progress));
            if (frame < totalFrames) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [isInView, value, reduceMotion]);

    return (
        <div ref={ref}>
            <p className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {display}
                {suffix}
            </p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">{label}</p>
        </div>
    );
}

export function HeroSection() {
    const socialLinks = [
        { label: 'GitHub', href: profile.social.github, Icon: Code2 },
        { label: 'LinkedIn', href: profile.social.linkedin, Icon: BriefcaseBusiness },
    ] as const;

    return (
        <section
            id="home"
            data-section="home"
            className="scroll-mt-28 pt-12 pb-16 sm:pt-16 sm:pb-24"
        >
            <Container>
                <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                    <div className="min-w-0">
                        <Badge
                            variant="secondary"
                            className="mb-6 gap-1.5 border border-border/50 px-2.5 py-1 text-xs font-medium"
                        >
                            <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
                            {profile.availability}
                        </Badge>

                        <TextReveal
                            as="h1"
                            text={profile.name}
                            className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
                        />
                        <TextReveal
                            as="p"
                            text={profile.headline}
                            delay={0.1}
                            className="mt-3 text-xl font-medium text-primary sm:text-2xl"
                        />

                        <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                            {profile.summary}
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Magnetic>
                                <a
                                    href={scheduleInterviewHref}
                                    className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                                >
                                    Schedule Interview
                                    <ArrowUpRight aria-hidden="true" className="size-5" />
                                </a>
                            </Magnetic>
                            <a
                                href={profile.resumeUrl}
                                download
                                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 text-base font-medium text-foreground transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                            >
                                <Download aria-hidden="true" className="size-5" />
                                Download Resume
                            </a>
                        </div>

                        <div className="mt-8 flex items-center gap-3">
                            {socialLinks.map(({ label, href, Icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={label}
                                    className="grid size-11 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                >
                                    <Icon aria-hidden="true" className="size-5" />
                                </a>
                            ))}
                            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                                <MapPin aria-hidden="true" className="size-4" />
                                {profile.location}
                            </span>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                        <Parallax distance={18} className="relative">
                            <GlassCard className="overflow-hidden p-2">
                                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-muted">
                                    <Image
                                        src="/chandru-photo.png"
                                        alt={`Portrait of ${profile.name}`}
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 100vw, 40vw"
                                        className="object-cover"
                                    />
                                </div>
                            </GlassCard>
                        </Parallax>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                            {profile.stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
                                >
                                    <GlassCard
                                        hoverable
                                        className="p-4"
                                    >
                                        <CountUpStat
                                            value={stat.value}
                                            suffix={stat.suffix}
                                            label={stat.label}
                                        />
                                    </GlassCard>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex justify-center">
                    <a
                        href="#about"
                        className="inline-flex flex-col items-center gap-1 text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label="Scroll to About section"
                    >
                        Scroll
                        <ArrowDown aria-hidden="true" className="size-4 animate-bounce" />
                    </a>
                </div>
            </Container>
        </section>
    );
}