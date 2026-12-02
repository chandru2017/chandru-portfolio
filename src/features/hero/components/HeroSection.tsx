'use client';

import { useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { HeroBackground } from '@/features/hero/components/hero-background/HeroBackground';
import { HeroContent } from '@/features/hero/components/hero-content/HeroContent';
import { BannerWithOrbitingIcons } from '@/features/hero/components/banner-with-orbiting-icons/BannerWithOrbitingIcons';
import { StatsCards } from '@/features/hero/components/stats-cards/StatsCards';
import { ScrollIndicator } from '@/features/hero/components/scroll-indicator/ScrollIndicator';

export const HeroSection = () => {
    const reduceMotion = useReducedMotion();

    return (
        <section id="home" data-section="home" className="relative min-h-screen overflow-hidden">
            <div className="scroll-mt-28 pt-24 sm:pt-28">
                <HeroBackground />

                <Container className="relative z-10">
                    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-12">
                        {/* Left side: direct text content, no card */}
                        <HeroContent />
                    </div>
                    {/* Stats cards section */}
                    <StatsCards />
                </Container>

                {/* Scroll indicator */}
                <ScrollIndicator />
            </div>

            {/* Right side: banner image with orbiting tech icons - positioned at bottom-right */}
            <div className="relative mx-auto hidden w-full max-w-7xl lg:block">
                <BannerWithOrbitingIcons reduceMotion={reduceMotion} />
            </div>
        </section>
    );
};
