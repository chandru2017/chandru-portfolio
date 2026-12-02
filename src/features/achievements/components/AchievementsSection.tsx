'use client';

import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { Award, Target, TrendingUp, Layers, CheckCircle2 } from 'lucide-react';
import { metrics, certificates } from '@/content';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';

type Metric = {
    label: string;
    from?: number;
    to?: number;
    value?: number;
    suffix?: string;
    approx?: boolean;
};

function CountUp({
    from,
    to,
    suffix = '',
    approx = false,
    duration = 2,
}: {
    from: number;
    to: number;
    suffix?: string;
    approx?: boolean;
    duration?: number;
}) {
    const [count, setCount] = useState(from);
    const reduceMotion = useReducedMotionPreference();
    const frameRef = useRef<number | null>(null);

    useEffect(() => {
        if (reduceMotion) {
            requestAnimationFrame(() => setCount(to));
            return;
        }

        const start = performance.now();

        function animate(now: number) {
            const progress = Math.min((now - start) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(from + (to - from) * eased);
            setCount(current);

            if (progress < 1) {
                frameRef.current = requestAnimationFrame(animate);
            }
        }

        frameRef.current = requestAnimationFrame(animate);

        return () => {
            if (frameRef.current) {
                cancelAnimationFrame(frameRef.current);
            }
        };
    }, [from, to, duration, reduceMotion]);

    return (
        <span className="font-mono tabular-nums">
            {approx && '~'}
            {count.toLocaleString()}
            {suffix}
        </span>
    );
}

function MetricCard({ metric, index }: { metric: Metric; index: number }) {
    const icons = [
        <Target className="size-6" key="1" />,
        <TrendingUp className="size-6" key="2" />,
        <Layers className="size-6" key="3" />,
        <CheckCircle2 className="size-6" key="4" />,
        <Award className="size-6" key="5" />,
    ];

    const from = metric.from ?? 0;
    const to = metric.to ?? metric.value ?? 0;
    const suffix = metric.suffix ?? '';
    const approx = metric.approx ?? false;

    return (
        <GlassCard hoverable className="p-6 text-center">
            <div className="text-primary mb-2">{icons[index % icons.length]}</div>
            <div className="text-foreground mb-1 text-3xl font-bold sm:text-4xl">
                <CountUp from={from} to={to} suffix={suffix} approx={approx} />
            </div>
            <p className="text-muted-foreground text-sm">{metric.label}</p>
        </GlassCard>
    );
}

type Certificate = {
    title: string;
    issuer: string;
};

function CertificateCard({ certificate }: { certificate: Certificate }) {
    return (
        <GlassCard hoverable className="p-6">
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 shrink-0 rounded-lg p-3">
                    <Award className="text-primary size-6" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                    <h3 className="text-foreground text-lg font-semibold">{certificate.title}</h3>
                    <p className="text-muted-foreground mt-1 text-sm">{certificate.issuer}</p>
                </div>
            </div>
        </GlassCard>
    );
}

export function AchievementsSection() {
    return (
        <section id="achievements" data-section="achievements" className="scroll-mt-28 py-16 sm:py-24">
            <Container>
                <Reveal>
                    <p className="text-primary text-sm font-semibold tracking-widest uppercase">Achievements</p>
                    <h2 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                        Measurable impact
                    </h2>
                </Reveal>

                <Stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3" staggerDelay={0.1}>
                    {metrics.map((metric, index) => (
                        <MetricCard key={metric.label} metric={metric} index={index} />
                    ))}
                </Stagger>

                <Reveal className="mt-16" delay={0.2}>
                    <p className="text-primary text-sm font-semibold tracking-widest uppercase">Certifications</p>
                </Reveal>

                <Stagger className="mt-6 grid gap-4 md:grid-cols-2" staggerDelay={0.1}>
                    {certificates.map((certificate) => (
                        <CertificateCard key={certificate.title} certificate={certificate} />
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}
