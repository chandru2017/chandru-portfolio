'use client';

import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '@/components/ui-custom/brand-icons';
import { profile } from '@/content/profile';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { ContactForm } from './contact-form';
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
                <header className="mx-auto max-w-3xl text-center mb-16">
                    <h2
                        id="contact-heading"
                        className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground"
                    >
                        Let&apos;s Work Together
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        I&apos;m always open to discussing new opportunities, interesting projects,
                        or just saying hello. Feel free to reach out!
                    </p>
                </header>

                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Contact Info - Left Column */}
                    <div className="lg:col-span-5">
                        <Stagger className="space-y-6" itemClassName="">
                            {/* Email */}
                            <GlassCard
                                hoverable
                                className="p-6 flex items-start gap-4"
                            >
                                <div className="flex-shrink-0 mt-0.5">
                                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Mail aria-hidden="true" className="size-5" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">Email</h3>
                                    <p className="mt-1 text-muted-foreground">
                                        <a
                                            href={`mailto:${profile.email}`}
                                            className="transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none rounded"
                                        >
                                            {profile.email}
                                        </a>
                                    </p>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        Best for: interview requests, project inquiries, collaborations
                                    </p>
                                </div>
                            </GlassCard>

                            {/* Phone */}
                            <GlassCard
                                hoverable
                                className="p-6 flex items-start gap-4"
                            >
                                <div className="flex-shrink-0 mt-0.5">
                                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Phone aria-hidden="true" className="size-5" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">Phone</h3>
                                    <p className="mt-1 text-muted-foreground">
                                        <a
                                            href={`tel:${profile.phone}`}
                                            className="transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none rounded"
                                        >
                                            {profile.phone}
                                        </a>
                                    </p>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        Available weekdays 10am–6pm IST
                                    </p>
                                </div>
                            </GlassCard>

                            {/* Location */}
                            <GlassCard
                                hoverable
                                className="p-6 flex items-start gap-4"
                            >
                                <div className="flex-shrink-0 mt-0.5">
                                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <MapPin aria-hidden="true" className="size-5" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">Location</h3>
                                    <p className="mt-1 text-muted-foreground">{profile.location}</p>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        Open to remote, hybrid, and relocation
                                    </p>
                                </div>
                            </GlassCard>

                            {/* Social Links */}
                            <GlassCard
                                hoverable
                                className="p-6 flex items-start gap-4"
                            >
                                <div className="flex-shrink-0 mt-0.5">
                                    <div className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <MessageSquare aria-hidden="true" className="size-5" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-foreground">Connect</h3>
                                    <div className="mt-3 flex flex-wrap gap-3">
                                        <a
                                            href={profile.social.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                            aria-label="LinkedIn profile"
                                        >
                                            <LinkedinIcon aria-hidden="true" className="size-4" />
                                            LinkedIn
                                        </a>
                                        <a
                                            href={profile.social.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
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
                            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary font-medium">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" aria-hidden="true" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" aria-hidden="true" />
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