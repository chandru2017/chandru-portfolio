import { HeroSection } from '@/features/hero';
import { AboutSection } from '@/features/about';

export default function Home() {
    return (
        <main
            id="main-content"
            className="flex w-full flex-1 flex-col"
        >
            <HeroSection />
            <AboutSection />
        </main>
    );
}