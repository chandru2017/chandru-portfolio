'use client';

import { motion } from 'motion/react';
import { Icon } from '@iconify/react';
import { cn } from '@/lib/utils';
import { INITIAL_ANGLES } from '@/features/hero/constants/tech-icons';

interface OrbitingIconProps {
    name: string;
    icon: string; // Iconify icon name
    className: string;
    orbitSize: number;
    index: number;
    reduceMotion: boolean | null;
}

export const OrbitingIcon = ({ name, icon, className, orbitSize, index, reduceMotion }: OrbitingIconProps) => {
    const shouldReduce = reduceMotion ?? false;

    // Extract color from className for inner glow
    const getGlowColor = (cls: string) => {
        if (cls.includes('orange')) return 'rgba(249, 115, 22, 0.7)';
        if (cls.includes('emerald')) return 'rgba(16, 185, 129, 0.7)';
        if (cls.includes('cyan')) return 'rgba(6, 182, 212, 0.7)';
        if (cls.includes('blue')) return 'rgba(59, 130, 246, 0.7)';
        if (cls.includes('sky')) return 'rgba(56, 189, 248, 0.7)';
        if (cls.includes('white')) return 'rgba(255, 255, 255, 0.6)';
        return 'rgba(6, 182, 212, 0.6)';
    };
    const glowColor = getGlowColor(className);

    // Center offset - positions orbit around the person on the right side
    const centerX = 270; // shift orbit center right to align with person
    const centerY = 100; // shift orbit center up slightly

    // Calculate final position based on angle and orbit size
    // orbitSize is a percentage (e.g., 78, 96, 114) - convert to viewport-relative units
    const angle = INITIAL_ANGLES[index];
    const radius = orbitSize / 50; // Convert to 0-1 scale
    const angleRad = (angle * Math.PI) / 180;
    const finalX = centerX + Math.cos(angleRad) * radius * 100; // percentage
    const finalY = centerY + Math.sin(angleRad) * radius * 100; // percentage

    // Stagger entrance delay for sequential animation
    const entranceDelay = index * 0.12;
    const entranceDuration = shouldReduce ? 0 : 0.8;

    return (
        <motion.div
            className={cn(
                'pointer-events-none absolute inset-0 flex items-center justify-center',
                'flex size-14 items-center justify-center rounded-2xl border bg-black/40 shadow-2xl backdrop-blur-xl',
                className,
            )}
            initial={shouldReduce ? undefined : { opacity: 0, scale: 0.3, x: 0, y: 0 }}
            animate={{
                opacity: 1,
                scale: 1,
                x: finalX,
                y: finalY,
            }}
            transition={{
                duration: entranceDuration,
                delay: entranceDelay,
                ease: 'easeOut',
            }}
            style={{
                boxShadow: `
                    0 0 0 1px rgba(255, 255, 255, 0.1),
                    0 10px 40px -10px rgba(0, 0, 0, 0.8),
                    0 0 30px -5px ${glowColor},
                    0 0 60px -10px ${glowColor},
                    inset 0 2px 4px rgba(255, 255, 255, 0.2),
                    inset 0 -2px 4px rgba(0, 0, 0, 0.4),
                    inset 0 0 15px ${glowColor}
                `,
            }}
        >
            <Icon icon={icon} className="size-7" />
            <span className="sr-only">{name}</span>
        </motion.div>
    );
};
