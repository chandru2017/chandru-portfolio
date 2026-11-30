'use client';

import { GlassCard } from '@/components/ui-custom/glass-card';
import { profile } from '@/content';

const GLOW_COLORS = [
    'rgba(6, 182, 212, 0.4)',   // cyan
    'rgba(249, 115, 22, 0.4)',  // orange
    'rgba(59, 130, 246, 0.4)',  // blue
    'rgba(16, 185, 129, 0.4)',  // emerald
] as const;

interface StatCardProps {
    value: number;
    suffix: string;
    label: string;
    glowColor: string;
}

const StatCard = ({ value, suffix, label, glowColor }: StatCardProps) => {
    return (
        <GlassCard
            hoverable
            className="p-4 text-center sm:p-6 relative"
            style={{
                boxShadow: `
                    0 0 0 1px rgba(255, 255, 255, 0.1),
                    0 10px 40px -10px rgba(0, 0, 0, 0.8),
                    0 0 30px -5px ${glowColor},
                    inset 0 2px 4px rgba(255, 255, 255, 0.2),
                    inset 0 0 15px ${glowColor}
                `,
            }}
        >
            <div className="text-3xl font-extrabold text-white drop-shadow-lg sm:text-4xl">
                {value}
                {suffix}
            </div>
            <p className="mt-1 text-sm font-medium text-slate-300 sm:text-base">
                {label}
            </p>
        </GlassCard>
    );
};

export const StatsCards = () => {
    return (
        <div className="relative z-10 mt-12 sm:mt-14 max-w-3xl">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
                {profile.stats.map((stat, i) => {
                    const glowColor = GLOW_COLORS[i % GLOW_COLORS.length];
                    return (
                        <StatCard
                            key={stat.label}
                            value={stat.value}
                            suffix={stat.suffix}
                            label={stat.label}
                            glowColor={glowColor}
                        />
                    );
                })}
            </div>
        </div>
    );
};