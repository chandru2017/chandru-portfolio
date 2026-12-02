'use client';

import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { Stagger } from '@/components/motion/Stagger';
import { Reveal } from '@/components/motion/Reveal';
import { motion, AnimatePresence } from 'motion/react';
import { projects, type Project } from '@/content';
import { ExternalLink, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';

function ProjectCard({ project }: { project: Project }) {
    return (
        <GlassCard hoverable className="overflow-hidden p-0">
            <div className="relative aspect-video overflow-hidden">
                {project.image ? (
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="absolute inset-0"
                    >
                        <Image
                            src={project.image}
                            alt={`Screenshot of ${project.title}`}
                            fill
                            className="object-cover transition-transform duration-300"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                    </motion.div>
                ) : (
                    <div className="from-primary/10 to-primary/5 absolute inset-0 flex items-center justify-center bg-gradient-to-br">
                        <div className="p-6 text-center">
                            <ExternalLink className="text-primary/30 mx-auto mb-3 size-12" />
                            <p className="text-muted-foreground">No preview available</p>
                        </div>
                    </div>
                )}
            </div>
            <div className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-foreground text-lg font-semibold">{project.title}</h3>
                    <span
                        className={cn(
                            'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                            project.type === 'Internal'
                                ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                                : 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
                        )}
                    >
                        {project.type}
                    </span>
                </div>
                <p className="text-muted-foreground text-sm leading-6">{project.role}</p>
                <p className="text-muted-foreground text-sm leading-6">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                        <span
                            key={tech}
                            className="border-border bg-background text-muted-foreground inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
                <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
                >
                    Visit site
                    <ChevronRight className="size-4" aria-hidden="true" />
                </a>
            </div>
        </GlassCard>
    );
}

export function ProjectsSection() {
    const [activeTab, setActiveTab] = useState<'all' | 'Internal' | 'Client'>('all');

    const filteredProjects = projects.filter((p) => (activeTab === 'all' ? true : p.type === activeTab));

    const featuredProjects = filteredProjects.filter((p) => p.featured);
    const otherProjects = filteredProjects.filter((p) => !p.featured);

    return (
        <section id="projects" data-section="projects" className="scroll-mt-28 py-16 sm:py-24">
            <Container>
                <Reveal>
                    <p className="text-primary text-sm font-semibold tracking-widest uppercase">Projects</p>
                    <h2 className="text-foreground mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                        Featured work
                    </h2>
                </Reveal>

                <div className="mt-8">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList variant="line" className="gap-2 bg-transparent p-0">
                            <TabsTrigger value="all">All</TabsTrigger>
                            <TabsTrigger value="Internal">Internal</TabsTrigger>
                            <TabsTrigger value="Client">Client</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>

                <Stagger className="mt-10 grid gap-6 md:grid-cols-2" staggerDelay={0.1}>
                    <AnimatePresence mode={'exit' as 'wait' | 'sync' | 'popLayout' | undefined}>
                        {featuredProjects.map((project) => (
                            <ProjectCard key={project.slug} project={project} />
                        ))}
                    </AnimatePresence>
                </Stagger>

                {otherProjects.length > 0 && (
                    <>
                        <Reveal className="mt-16" delay={0.2}>
                            <p className="text-primary text-sm font-semibold tracking-widest uppercase">
                                Other projects
                            </p>
                        </Reveal>
                        <Stagger className="mt-6 grid gap-6 md:grid-cols-2" staggerDelay={0.1}>
                            <AnimatePresence mode={'exit' as 'wait' | 'sync' | 'popLayout' | undefined}>
                                {otherProjects.map((project) => (
                                    <ProjectCard key={project.slug} project={project} />
                                ))}
                            </AnimatePresence>
                        </Stagger>
                    </>
                )}
            </Container>
        </section>
    );
}
