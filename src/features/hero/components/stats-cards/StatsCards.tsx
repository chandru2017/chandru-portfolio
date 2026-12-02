'use client';

import { GlassCard } from '@/components/ui-custom/GlassCard';
import { profile } from '@/content';

interface StatCardProps {
    value: number;
    suffix: string;
    label: string;
}

const StatCard = ({ value, suffix, label }: StatCardProps) => {
    return (
        <GlassCard hoverable className="p-4 text-center sm:p-6">
            <div className="text-foreground text-3xl font-extrabold sm:text-4xl">
                {value}
                {suffix}
            </div>
            <p className="text-muted-foreground mt-1 text-sm font-medium sm:text-base">{label}</p>
        </GlassCard>
    );
};

export const StatsCards = () => {
    return (
        <div className="relative z-10 mt-12 max-w-3xl sm:mt-14">
            <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2">
                {profile.stats.map((stat) => (
                    <StatCard key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
                ))}
            </div>
        </div>
    );
};
