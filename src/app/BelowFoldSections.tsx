'use client';

import dynamic from 'next/dynamic';

// Keep sections code-split while rendering their real content to preserve page geometry.
const SkillsSection = dynamic(() => import('@/features/skills').then((mod) => mod.SkillsSection));
const ExperienceSection = dynamic(() => import('@/features/experience').then((mod) => mod.ExperienceSection));
const ProjectsSection = dynamic(() => import('@/features/projects').then((mod) => mod.ProjectsSection));
const EducationSection = dynamic(() => import('@/features/education').then((mod) => mod.EducationSection));
const AchievementsSection = dynamic(() => import('@/features/achievements').then((mod) => mod.AchievementsSection));
const ContactSection = dynamic(() => import('@/features/contact').then((mod) => mod.ContactSection));

export const BelowFoldSections = () => {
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
};
