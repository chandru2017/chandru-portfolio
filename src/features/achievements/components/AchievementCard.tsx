import type { AchievementCardProps } from '@/types';

export const AchievementCard = ({ children }: AchievementCardProps) => (
    <div className="group hover:border-primary/40 relative flex justify-start gap-4 overflow-hidden rounded-xl border border-black/5 bg-black/[0.03] p-4 transition-colors dark:border-white/10 dark:bg-white/5">
        {children}
    </div>
);
