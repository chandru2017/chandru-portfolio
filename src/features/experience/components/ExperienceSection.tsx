'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/motion/Reveal';
import { Stagger } from '@/components/motion/Stagger';
import { experience } from '@/content';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';
import { TimelineItem } from './TimelineItem';

export const ExperienceSection = () => {
    const timelineRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotionPreference();
    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ['start end', 'end start'],
    });
    const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section id="experience" data-section="experience" className="scroll-mt-28 pb-16 sm:pb-24">
            <Container>
                <Reveal>
                    <p className="text-primary text-sm font-semibold tracking-widest uppercase">Experience</p>
                    <h2 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                        Professional journey
                    </h2>
                </Reveal>

                <div ref={timelineRef} className="relative mt-10">
                    <motion.div
                        aria-hidden="true"
                        className="from-primary/80 via-primary/40 absolute top-8 bottom-0 left-3 w-px origin-top bg-gradient-to-b to-transparent lg:left-1/2"
                        style={{
                            scaleY: reduceMotion ? 1 : lineScale,
                            transformOrigin: 'top',
                        }}
                    />
                    <Stagger
                        className="relative grid grid-cols-1 gap-y-8 lg:grid-cols-2 lg:gap-x-[6.5rem] lg:gap-y-12"
                        itemClassName="min-w-0"
                        staggerDelay={0.12}
                    >
                        {experience.map((item, index) => (
                            <TimelineItem key={`${item.company}-${item.role}`} item={item} index={index} />
                        ))}
                    </Stagger>
                </div>
            </Container>
        </section>
    );
};
