'use client';

import { HeroSection } from '@/features/hero';
import { AboutSection } from '@/features/about';
import { BelowFoldSections } from './below-fold-sections';

const Home = () => {
    return (
        <main id="main-content" className="flex w-full flex-1 flex-col">
            <HeroSection />
            <AboutSection />
            <BelowFoldSections />
        </main>
    );
};

export default Home;
