'use client';

import { Container } from '@/components/layout/Container';
import { Stagger } from '@/components/motion/Stagger';
import { Reveal } from '@/components/motion/Reveal';
import { projects } from '@/content';
import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { ProjectCard } from './ProjectCard';
import { cn } from '@/lib/utils';

export const ProjectsSection = () => {
    const [activeTab, setActiveTab] = useState<'all' | 'Internal' | 'Client'>('all');

    const filteredProjects = projects.filter((p) => (activeTab === 'all' ? true : p.type === activeTab));

    const featuredProjects = filteredProjects.filter((p) => p.featured);
    const otherProjects = filteredProjects.filter((p) => !p.featured);
    const featuredGridClass =
        featuredProjects.length === 1 ? 'md:mx-auto md:max-w-3xl md:grid-cols-1' : 'md:grid-cols-2';

    return (
        <section id="projects" data-section="projects" className="scroll-mt-28 pb-16 sm:pb-24">
            <Container>
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <Reveal>
                        <p className="text-primary text-sm font-semibold tracking-widest uppercase">Projects</p>
                        <h2 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                            Featured work
                        </h2>
                    </Reveal>
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full sm:w-fit">
                        <TabsList aria-label="Filter projects" variant="line" className="gap-2 bg-transparent p-0">
                            <TabsTrigger value="all">All</TabsTrigger>
                            <TabsTrigger value="Internal">Internal</TabsTrigger>
                            <TabsTrigger value="Client">Client</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>

                <Stagger className={cn('mt-10 grid gap-6', featuredGridClass)} staggerDelay={0.1}>
                    {featuredProjects.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                    ))}
                </Stagger>

                {otherProjects.length > 0 && (
                    <>
                        <Reveal className="mt-16" delay={0.2}>
                            <p className="text-primary text-sm font-semibold tracking-widest uppercase">
                                Other projects
                            </p>
                        </Reveal>
                        <Stagger className="mt-6 grid gap-6 md:grid-cols-2" staggerDelay={0.1}>
                            {otherProjects.map((project) => (
                                <ProjectCard key={project.slug} project={project} />
                            ))}
                        </Stagger>
                    </>
                )}
            </Container>
        </section>
    );
};
