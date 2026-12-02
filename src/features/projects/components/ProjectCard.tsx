'use client';

import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import type { Project } from '@/content/projects';
import { useReducedMotionPreference } from '@/hooks/use-reduced-motion-preference';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
    project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
    const reduceMotion = useReducedMotionPreference();

    return (
        <GlassCard as="article" hoverable className="flex h-full flex-col overflow-hidden p-0">
            {project.image && (
                <div className="relative aspect-video shrink-0 overflow-hidden">
                    <motion.div
                        className="absolute inset-0"
                        whileHover={reduceMotion ? undefined : { scale: 1.04 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                        <Image
                            src={project.image}
                            alt={`Screenshot of ${project.title}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
                        />
                    </motion.div>
                </div>
            )}

            <div className="flex flex-1 flex-col p-6 sm:p-7">
                <span
                    className={cn(
                        'inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-medium',
                        project.type === 'Internal'
                            ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
                    )}
                >
                    {project.type} project
                </span>
                <h3 className="text-foreground mt-4 text-xl leading-snug font-semibold sm:text-2xl">{project.title}</h3>
                <p className="text-primary mt-2 text-sm font-medium">{project.role}</p>
                {project.description && (
                    <p className="text-muted-foreground mt-4 text-sm leading-6">{project.description}</p>
                )}

                <ul className="mt-5 mb-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                    {project.tech.map((tech) => (
                        <li
                            key={tech}
                            className="border-border bg-background text-muted-foreground inline-flex items-center rounded-full border px-2.5 py-1 text-xs"
                        >
                            {tech}
                        </li>
                    ))}
                </ul>

                <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} site (opens in a new tab)`}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                    Visit live site
                    <ExternalLink className="size-4" aria-hidden="true" />
                </a>
            </div>
        </GlassCard>
    );
};
