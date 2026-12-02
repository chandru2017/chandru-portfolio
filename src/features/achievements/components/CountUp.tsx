'use client';

import { useEffect, useState } from 'react';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';
import type { AchievementCountUpProps } from '@/types';

export const CountUp = ({ from, to, suffix = '', approx = false, duration = 2 }: AchievementCountUpProps) => {
    const [count, setCount] = useState(from);
    const reduceMotion = useReducedMotionPreference();

    useEffect(() => {
        let frameId = 0;

        if (reduceMotion) {
            frameId = requestAnimationFrame(() => setCount(to));
            return () => cancelAnimationFrame(frameId);
        }

        const start = performance.now();

        const animate = (now: number) => {
            const progress = Math.min((now - start) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(from + (to - from) * eased));

            if (progress < 1) {
                frameId = requestAnimationFrame(animate);
            }
        };

        frameId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frameId);
    }, [duration, from, reduceMotion, to]);

    return (
        <span className="font-mono tabular-nums">
            {approx && '~'}
            {count.toLocaleString()}
            {suffix}
        </span>
    );
};
