import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { certificates, metrics } from '@/content';
import { CertificateCard } from '@/features/achievements/components/CertificateCard';
import { MetricCard } from '@/features/achievements/components/MetricCard';

export const AchievementsSection = () => (
    <section id="achievements" data-section="achievements" className="scroll-mt-28 pb-16 sm:pb-24">
        <Container>
            <Reveal>
                <p className="text-primary text-sm font-semibold tracking-widest uppercase">Achievements</p>
                <h2 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                    Measurable impact
                </h2>
            </Reveal>

            <GlassCard className="mt-10 p-6 sm:p-8">
                <Stagger className="grid gap-3 md:grid-cols-2 lg:grid-cols-3" staggerDelay={0.1}>
                    {metrics.map((metric, index) => (
                        <MetricCard key={metric.label} metric={metric} index={index} />
                    ))}
                </Stagger>
            </GlassCard>

            <Reveal className="mt-16" delay={0.2}>
                <p className="text-primary text-sm font-semibold tracking-widest uppercase">Certifications</p>
            </Reveal>

            <GlassCard className="mt-6 p-6 sm:p-8">
                <Stagger className="grid gap-3 md:grid-cols-2" staggerDelay={0.1}>
                    {certificates.map((certificate) => (
                        <CertificateCard key={certificate.title} certificate={certificate} />
                    ))}
                </Stagger>
            </GlassCard>
        </Container>
    </section>
);
