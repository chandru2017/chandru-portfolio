'use client';

import Image from 'next/image';
import { Container } from '@/components/layout/container';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { Stagger } from '@/components/motion/stagger';
import { Reveal } from '@/components/motion/reveal';
import { motion, AnimatePresence } from 'motion/react';
import { projects, type Project } from '@/content';
import { ExternalLink, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

function ProjectCard({ project }: { project: Project }) {
    return (
        <GlassCard hoverable className="p-0 overflow-hidden">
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
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                        <div className="text-center p-6">
                            <ExternalLink className="mx-auto mb-3 size-12 text-primary/30" />
                            <p className="text-muted-foreground">No preview available</p>
                        </div>
                    </div>
                )}
            </div>
            <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
                    <span
                        className={cn(
                            'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                            project.type === 'Internal'
                                ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                                : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        )}
                    >
                        {project.type}
                    </span>
                </div>
                <p className="text-sm text-muted-foreground leading-6">{project.role}</p>
                <p className="text-sm text-muted-foreground leading-6">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                        <span
                            key={tech}
                            className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted-foreground"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
                <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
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

    const filteredProjects = projects.filter((p) =>
        activeTab === 'all' ? true : p.type === activeTab
    );

    const featuredProjects = filteredProjects.filter((p) => p.featured);
    const otherProjects = filteredProjects.filter((p) => !p.featured);

    return (
        <section
            id="projects"
            data-section="projects"
            className="scroll-mt-28 py-16 sm:py-24"
        >
            <Container>
                <Reveal>
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                        Projects
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Featured work
                    </h2>
                </Reveal>

                <div className="mt-8">
                    <Tabs
                        value={activeTab}
                        onValueChange={setActiveTab}
                        className="w-full"
                    >
                        <TabsList variant="line" className="gap-2 bg-transparent p-0">
                            <TabsTrigger value="all">All</TabsTrigger>
                            <TabsTrigger value="Internal">Internal</TabsTrigger>
                            <TabsTrigger value="Client">Client</TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>

                <Stagger className="mt-10 grid gap-6 md:grid-cols-2" staggerDelay={0.1}>
                    <AnimatePresence mode={"exit" as "wait" | "sync" | "popLayout" | undefined}>{featuredProjects.map((project) => (
                            <ProjectCard
                                key={project.slug}
                                project={project}
                            />
                        ))}
                    </AnimatePresence>
                </Stagger>

                {otherProjects.length > 0 && (
                    <>
                        <Reveal className="mt-16" delay={0.2}>
                            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                                Other projects
                            </p>
                        </Reveal>
                        <Stagger className="mt-6 grid gap-6 md:grid-cols-2" staggerDelay={0.1}>
                            <AnimatePresence mode={"exit" as "wait" | "sync" | "popLayout" | undefined}>{otherProjects.map((project) => (
                                    <ProjectCard
                                        key={project.slug}
                                        project={project}
                                    />
                                ))}
                            </AnimatePresence>
                        </Stagger>
                    </>
                )}
            </Container>
        </section>
    );
}