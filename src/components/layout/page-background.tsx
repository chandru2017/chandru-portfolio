'use client';

import { motion } from 'motion/react';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';
import { useMediaQuery } from '@/hooks/use-media-query';

/**
 * Low-contrast animated backdrop used across light and dark themes.
 * Optimized for mobile: reduces blur intensity and disables animation on small screens.
 * Respects reduced motion preference.
 */
export function PageBackground() {
    const reduceMotion = useReducedMotionPreference();
    const isMobile = useMediaQuery('(max-width: 768px)');

    // On mobile or reduced motion, we don't animate and reduce opacity to improve performance
    const shouldAnimate = !reduceMotion && !isMobile;
    const opacityClass = isMobile ? 'opacity-40' : 'opacity-100';

    return (
        <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            <motion.div
                animate={
                    shouldAnimate
                        ? { x: [0, 28, -12, 0], y: [0, -18, 12, 0] }
                        : undefined
                }
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                className={`
                    absolute -top-52 left-[8%] size-[36rem] rounded-full
                    bg-violet-500/12 dark:bg-violet-500/10
                    blur-3xl md:blur-3xl
                    ${opacityClass}
                `}
                style={{ willChange: shouldAnimate ? 'transform' : 'auto' }}
            />
            <motion.div
                animate={
                    shouldAnimate
                        ? { x: [0, -22, 16, 0], y: [0, 20, -10, 0] }
                        : undefined
                }
                transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
                className={`
                    absolute right-[-12rem] bottom-[-10rem] size-[32rem] rounded-full
                    bg-indigo-400/10 dark:bg-indigo-400/8
                    blur-3xl md:blur-3xl
                    ${opacityClass}
                `}
                style={{ willChange: shouldAnimate ? 'transform' : 'auto' }}
            />
        </div>
    );
}