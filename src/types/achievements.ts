import type { ReactNode } from 'react';

export interface AchievementMetricBase {
    readonly label: string;
    readonly suffix?: string;
    readonly approx?: boolean;
}

export type AchievementMetric =
    | (AchievementMetricBase & {
          readonly from: number;
          readonly to: number;
      })
    | (AchievementMetricBase & {
          readonly value: number;
      });

export interface AchievementCertificate {
    readonly title: string;
    readonly issuer: string;
}

export interface AchievementCountUpProps {
    readonly from: number;
    readonly to: number;
    readonly suffix?: string;
    readonly approx?: boolean;
    readonly duration?: number;
}

export interface AchievementMetricCardProps {
    readonly metric: AchievementMetric;
    readonly index: number;
}

export interface AchievementCertificateCardProps {
    readonly certificate: AchievementCertificate;
}

export interface AchievementCardProps {
    readonly children: ReactNode;
}
