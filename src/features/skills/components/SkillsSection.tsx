'use client';

import { Container } from '@/components/layout/Container';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { Stagger } from '@/components/motion/Stagger';
import { Marquee } from '@/components/motion/Marquee';
import { Icon } from '@iconify/react';
import { getSkillIcon } from '@/features/skills/constants/skill-icons';
import { coreTech, skillGroups } from '@/content';

export const SkillsSection = () => {
    return (
        <section id="skills" data-section="skills" className="scroll-mt-28 pb-16 sm:pb-24">
            <Container>
                <Stagger staggerDelay={0.06} className="max-w-2xl">
                    <p className="text-primary text-sm font-semibold tracking-widest uppercase">Skills</p>
                    <h2 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                        Technologies & expertise
                    </h2>
                </Stagger>

                <Stagger
                    className="mt-10 columns-1 gap-6 md:columns-2 lg:columns-3"
                    itemClassName="mb-6 break-inside-avoid"
                    staggerDelay={0.08}
                >
                    {skillGroups.map((group) => (
                        <GlassCard key={group.title} hoverable className="p-6">
                            <h3 className="text-primary text-sm font-semibold tracking-widest uppercase">
                                {group.title}
                            </h3>
                            <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                                {group.items.map((item) => (
                                    <li
                                        key={item}
                                        className="border-border bg-background text-foreground inline-flex items-center rounded-full border px-3 py-1 text-sm"
                                    >
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </GlassCard>
                    ))}
                </Stagger>

                <Stagger className="mt-16" delay={0.3}>
                    <h3 className="text-primary mb-4 text-sm font-semibold tracking-widest uppercase">Core tech</h3>
                    <Marquee
                        label="Core technologies"
                        duration={30}
                        className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
                    >
                        {coreTech.map((tech) => {
                            const icon = getSkillIcon(tech);
                            return (
                                <GlassCard
                                    key={tech}
                                    className="text-foreground flex h-20 min-w-[90px] flex-col items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap sm:text-sm"
                                >
                                    <Icon icon={icon.icon} className="size-7 h-7 w-7 flex-shrink-0" />
                                    <span>{tech}</span>
                                </GlassCard>
                            );
                        })}
                    </Marquee>
                </Stagger>
            </Container>
        </section>
    );
};
