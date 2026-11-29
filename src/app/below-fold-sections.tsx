'use client';

import dynamic from 'next/dynamic';

// Below-fold sections - dynamically imported for performance
const SkillsSection = dynamic(() => import('@/features/skills').then((mod) => mod.SkillsSection), {
    ssr: false,
    loading: () => <div className="h-64" aria-hidden="true" />,
});

const ExperienceSection = dynamic(() => import('@/features/experience').then((mod) => mod.ExperienceSection), {
    ssr: false,
    loading: () => <div className="h-64" aria-hidden="true" />,
});

const ProjectsSection = dynamic(() => import('@/features/projects').then((mod) => mod.ProjectsSection), {
    ssr: false,
    loading: () => <div className="h-64" aria-hidden="true" />,
});

const EducationSection = dynamic(() => import('@/features/education').then((mod) => mod.EducationSection), {
    ssr: false,
    loading: () => <div className="h-64" aria-hidden="true" />,
});

const AchievementsSection = dynamic(
    () => import('@/features/achievements').then((mod) => mod.AchievementsSection),
    {
        ssr: false,
        loading: () => <div className="h-64" aria-hidden="true" />,
    }
);

const ContactSection = dynamic(() => import('@/features/contact').then((mod) => mod.ContactSection), {
    ssr: false,
    loading: () => <div className="h-64" aria-hidden="true" />,
});

export function BelowFoldSections() {
    return (
        <>
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection />
            <EducationSection />
            <AchievementsSection />
            <ContactSection />
        </>
    );
}