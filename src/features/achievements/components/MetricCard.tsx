import { Award, CheckCircle2, Layers, Target, TrendingUp } from 'lucide-react';
import { AchievementCard } from '@/features/achievements/components/AchievementCard';
import { CountUp } from '@/features/achievements/components/CountUp';
import type { AchievementMetricCardProps } from '@/types';

const metricIcons = [Target, TrendingUp, Layers, CheckCircle2, Award] as const;

export const MetricCard = ({ metric, index }: AchievementMetricCardProps) => {
    const Icon = metricIcons[index % metricIcons.length];
    const from = 'from' in metric ? metric.from : 0;
    const to = 'to' in metric ? metric.to : metric.value;

    return (
        <AchievementCard>
            <div className="bg-primary/10 text-primary shadow-primary/20 relative flex size-9 shrink-0 items-center justify-center rounded-lg shadow-sm">
                <Icon className="size-6" aria-hidden="true" />
            </div>
            <div className="flex min-w-0 flex-col items-start justify-start gap-2 text-left">
                <p className="text-foreground text-3xl font-bold sm:text-4xl">
                    <CountUp from={from} to={to} suffix={metric.suffix} approx={metric.approx} />
                </p>
                <p className="text-muted-foreground text-sm">{metric.label}</p>
            </div>
        </AchievementCard>
    );
};
