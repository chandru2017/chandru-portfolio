'use client';

import Lenis from 'lenis';
import { useEffect, type ReactNode } from 'react';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';

/** Props for the optional Lenis smooth-scroll provider. */
export interface SmoothScrollProviderProps {
    /** Application subtree to render without adding a DOM wrapper. */
    children: ReactNode;
}

/**
 * Adds responsive, low-latency wheel scrolling while keeping touch scrolling native.
 */
export const SmoothScrollProvider = ({ children }: SmoothScrollProviderProps) => {
    const reduceMotion = useReducedMotionPreference();

    useEffect(() => {
        if (
            reduceMotion ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            window.matchMedia('(pointer: coarse)').matches
        ) {
            return;
        }

        const lenis = new Lenis({
            autoRaf: true,
            lerp: 0.16,
            wheelMultiplier: 1.1,
            anchors: true,
            stopInertiaOnNavigate: true,
        });

        return () => lenis.destroy();
    }, [reduceMotion]);

    return <>{children}</>;
};
