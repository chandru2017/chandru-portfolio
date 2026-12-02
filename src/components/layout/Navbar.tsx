'use client';

import { ArrowUpRight, Code2 } from 'lucide-react';
import { useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { ThemeToggle } from '@/components/ThemeToggle';
import { navigationLinks, profile } from '@/content';
import { cn } from '@/lib/utils';
import { scheduleInterviewHref } from '@/lib/contact';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setActiveSection, setMobileNavOpen } from '@/store/ui-slice';
import { MobileNavSheet } from './MobileNavSheet';

const subscribeToScroll = (onChange: () => void) => {
    window.addEventListener('scroll', onChange, { passive: true });
    return () => window.removeEventListener('scroll', onChange);
};

const getScrollSnapshot = () => {
    return window.scrollY > 16;
};

const getServerScrollSnapshot = () => {
    return false;
};

export const Navbar = () => {
    const dispatch = useAppDispatch();
    const activeSection = useAppSelector((state) => state.ui.activeSection);
    const mobileNavOpen = useAppSelector((state) => state.ui.mobileNavOpen);
    const scrolled = useSyncExternalStore(subscribeToScroll, getScrollSnapshot, getServerScrollSnapshot);

    useEffect(() => {
        const sections = document.querySelectorAll('[data-section]');
        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);
                const activeId = visibleSections[0]?.target.getAttribute('data-section');

                if (activeId) dispatch(setActiveSection(activeId));
            },
            { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, [dispatch]);

    const selectSection = (id: string) => {
        dispatch(setActiveSection(id));
        dispatch(setMobileNavOpen(false));
    };

    return (
        <header className="fixed inset-0 z-50 mx-auto mt-4 h-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <GlassCard
                as="nav"
                aria-label="Main navigation"
                blurOnScroll
                scrolled={scrolled}
                className="flex h-16 items-center justify-between gap-2 px-2 sm:gap-4 sm:px-5"
            >
                <Link
                    href="#main-content"
                    onClick={() => selectSection('home')}
                    className="text-foreground focus-visible:ring-ring inline-flex min-w-0 items-center gap-1 text-sm font-semibold tracking-tight focus-visible:ring-2 focus-visible:outline-none sm:gap-2 sm:text-base"
                >
                    <Code2 aria-hidden="true" className="text-primary size-4 shrink-0 sm:size-5" />
                    <span className="truncate">{profile.firstName}</span>
                    <span className="text-cyan-700 drop-shadow-lg dark:text-cyan-400">{profile.lastName}</span>
                </Link>

                <div className="hidden items-center gap-1 lg:flex">
                    {navigationLinks.map((link) => (
                        <Link
                            key={link.id}
                            href={link.href}
                            onClick={() => selectSection(link.id)}
                            aria-current={activeSection === link.id ? 'location' : undefined}
                            className={cn(
                                'focus-visible:ring-ring rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none',
                                activeSection === link.id
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    <div className="hidden sm:block">
                        <Link
                            href={scheduleInterviewHref}
                            className="bg-primary text-primary-foreground hover:bg-primary/80 focus-visible:ring-ring/50 inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:outline-none"
                        >
                            Schedule Interview
                            <ArrowUpRight aria-hidden="true" />
                        </Link>
                    </div>
                    <ThemeToggle />
                    <MobileNavSheet open={mobileNavOpen} onOpenChange={(open) => dispatch(setMobileNavOpen(open))} />
                </div>
            </GlassCard>
        </header>
    );
};
