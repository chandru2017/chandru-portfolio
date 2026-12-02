import { Award } from 'lucide-react';
import { AchievementCard } from '@/features/achievements/components/AchievementCard';
import type { AchievementCertificateCardProps } from '@/types';

export const CertificateCard = ({ certificate }: AchievementCertificateCardProps) => (
    <AchievementCard>
        <div className="bg-primary/10 text-primary shadow-primary/20 relative flex size-9 shrink-0 items-center justify-center rounded-lg shadow-sm">
            <Award className="size-6" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1 text-left">
            <h3 className="text-foreground text-lg font-semibold">{certificate.title}</h3>
            <p className="text-muted-foreground mt-1 text-sm">{certificate.issuer}</p>
        </div>
    </AchievementCard>
);
