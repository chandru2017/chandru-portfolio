'use client';

import { ArrowUpRight, Download, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { TextReveal } from '@/components/motion/text-reveal';
import { Magnetic } from '@/components/motion/magnetic';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Icon } from '@iconify/react';
import { profile } from '@/content';
import { scheduleInterviewHref } from '@/lib/contact';

const socialLinks = [
    { label: 'GitHub', href: profile.social.github, icon: 'mdi:github' },
    { label: 'LinkedIn', href: profile.social.linkedin, icon: 'mdi:linkedin' },
] as const;

export const HeroContent = () => {
    return (
        <div className="min-w-0 self-center">
            <Badge
                variant="secondary"
                className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300"
            >
                <span className="size-2 animate-pulse rounded-full bg-cyan-400" />
                {profile.availability}
            </Badge>

            <TextReveal
                as="h1"
                text="Hello, I'm"
                className="text-2xl font-extrabold tracking-tight text-white drop-shadow-lg sm:text-3xl lg:text-4xl"
            />

            <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                <span className="text-white drop-shadow-lg">Chandra</span>
                <span className="text-cyan-400 drop-shadow-lg">Sekaran</span>
                <span aria-hidden="true" className="text-4xl sm:text-5xl">
                    🤝
                </span>
            </p>

            <TextReveal
                as="p"
                text={profile.headline}
                delay={0.1}
                className="mt-3 text-lg font-semibold text-cyan-300 drop-shadow lg:text-xl"
            />

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">{profile.summary}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Magnetic>
                    <a
                        href={scheduleInterviewHref}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 text-base font-medium text-white shadow-lg shadow-cyan-500/25 transition-all hover:from-cyan-400 hover:to-blue-500 hover:shadow-cyan-500/40 focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:outline-none"
                    >
                        Schedule Interview
                        <ArrowUpRight aria-hidden="true" className="size-5" />
                    </a>
                </Magnetic>
                <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-base font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
                >
                    <Download aria-hidden="true" className="size-5" />
                    Download Resume
                </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
                {socialLinks.map(({ label, href, icon }) => (
                    <Tooltip key={label}>
                        <TooltipTrigger>
                            <a
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={label}
                                className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none"
                            >
                                <Icon icon={icon} aria-hidden="true" className="size-5" />
                            </a>
                        </TooltipTrigger>
                        <TooltipContent side="top" sideOffset={6}>
                            {label}
                        </TooltipContent>
                    </Tooltip>
                ))}
                <span className="ml-1 inline-flex items-center gap-1.5 text-sm font-medium text-slate-200">
                    <MapPin aria-hidden="true" className="size-4" />
                    {profile.location}
                </span>
            </div>
        </div>
    );
};
