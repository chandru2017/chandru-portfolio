'use client';

import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '@/components/ui-custom/BrandIcons';
import { profile } from '@/content/profile';
import { GlassCard } from '@/components/ui-custom/GlassCard';
import { ContactForm } from './ContactForm';
import { Stagger } from '@/components/motion';

export function ContactSection() {
    return (
        <section
            id="contact"
            data-section="contact"
            className="relative py-20 md:py-28 lg:py-32"
            aria-labelledby="contact-heading"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <header className="mx-auto mb-16 max-w-3xl text-center">
                    <h2
                        id="contact-heading"
                        className="text-foreground text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
                    >
                        Let&apos;s Work Together
                    </h2>
                    <p className="text-muted-foreground mx-auto mt-4 max-w-2xl text-lg">
                        I&apos;m always open to discussing new opportunities, interesting projects, or just saying
                        hello. Feel free to reach out!
                    </p>
                </header>

                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Contact Info - Left Column */}
                    <div className="lg:col-span-5">
                        <Stagger className="space-y-6" itemClassName="">
                            {/* Email */}
                            <GlassCard hoverable className="flex items-start gap-4 p-6">
                                <div className="mt-0.5 flex-shrink-0">
                                    <div className="bg-primary/10 text-primary inline-flex size-11 items-center justify-center rounded-xl">
                                        <Mail aria-hidden="true" className="size-5" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-foreground text-lg font-semibold">Email</h3>
                                    <p className="text-muted-foreground mt-1">
                                        <a
                                            href={`mailto:${profile.email}`}
                                            className="hover:text-primary focus-visible:ring-ring rounded transition-colors focus-visible:ring-2 focus-visible:outline-none"
                                        >
                                            {profile.email}
                                        </a>
                                    </p>
                                    <p className="text-muted-foreground mt-2 text-sm">
                                        Best for: interview requests, project inquiries, collaborations
                                    </p>
                                </div>
                            </GlassCard>

                            {/* Phone */}
                            <GlassCard hoverable className="flex items-start gap-4 p-6">
                                <div className="mt-0.5 flex-shrink-0">
                                    <div className="bg-primary/10 text-primary inline-flex size-11 items-center justify-center rounded-xl">
                                        <Phone aria-hidden="true" className="size-5" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-foreground text-lg font-semibold">Phone</h3>
                                    <p className="text-muted-foreground mt-1">
                                        <a
                                            href={`tel:${profile.phone}`}
                                            className="hover:text-primary focus-visible:ring-ring rounded transition-colors focus-visible:ring-2 focus-visible:outline-none"
                                        >
                                            {profile.phone}
                                        </a>
                                    </p>
                                    <p className="text-muted-foreground mt-2 text-sm">
                                        Available weekdays 10am–6pm IST
                                    </p>
                                </div>
                            </GlassCard>

                            {/* Location */}
                            <GlassCard hoverable className="flex items-start gap-4 p-6">
                                <div className="mt-0.5 flex-shrink-0">
                                    <div className="bg-primary/10 text-primary inline-flex size-11 items-center justify-center rounded-xl">
                                        <MapPin aria-hidden="true" className="size-5" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-foreground text-lg font-semibold">Location</h3>
                                    <p className="text-muted-foreground mt-1">{profile.location}</p>
                                    <p className="text-muted-foreground mt-2 text-sm">
                                        Open to remote, hybrid, and relocation
                                    </p>
                                </div>
                            </GlassCard>

                            {/* Social Links */}
                            <GlassCard hoverable className="flex items-start gap-4 p-6">
                                <div className="mt-0.5 flex-shrink-0">
                                    <div className="bg-primary/10 text-primary inline-flex size-11 items-center justify-center rounded-xl">
                                        <MessageSquare aria-hidden="true" className="size-5" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-foreground text-lg font-semibold">Connect</h3>
                                    <div className="mt-3 flex flex-wrap gap-3">
                                        <a
                                            href={profile.social.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="border-border bg-background text-foreground hover:bg-muted hover:border-primary/50 focus-visible:ring-ring inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
                                            aria-label="LinkedIn profile"
                                        >
                                            <LinkedinIcon aria-hidden="true" className="size-4" />
                                            LinkedIn
                                        </a>
                                        <a
                                            href={profile.social.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="border-border bg-background text-foreground hover:bg-muted hover:border-primary/50 focus-visible:ring-ring inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
                                            aria-label="GitHub profile"
                                        >
                                            <GithubIcon aria-hidden="true" className="size-4" />
                                            GitHub
                                        </a>
                                    </div>
                                </div>
                            </GlassCard>
                        </Stagger>

                        {/* Availability badge */}
                        <GlassCard className="mt-8 p-6 text-center">
                            <div className="bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full px-4 py-2 font-medium">
                                <span className="relative flex h-2 w-2">
                                    <span
                                        className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                                        aria-hidden="true"
                                    />
                                    <span
                                        className="bg-primary relative inline-flex h-2 w-2 rounded-full"
                                        aria-hidden="true"
                                    />
                                </span>
                                {profile.availability}
                            </div>
                        </GlassCard>
                    </div>

                    {/* Contact Form - Right Column */}
                    <div className="lg:col-span-7">
                        <GlassCard className="p-6 md:p-8">
                            <ContactForm />
                        </GlassCard>
                    </div>
                </div>
            </div>
        </section>
    );
}
