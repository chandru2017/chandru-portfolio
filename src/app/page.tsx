import { HeroSection } from '@/features/hero';
import { AboutSection } from '@/features/about';
import { SkillsSection } from '@/features/skills';
import { ExperienceSection } from '@/features/experience';

export default function Home() {
    return (
        <main
            id="main-content"
            className="flex w-full flex-1 flex-col"
        >
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
        </main>
    );
}