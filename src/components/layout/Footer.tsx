import { ArrowUpRight, Mail } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { navigationLinks, profile } from '@/content';
import Link from 'next/link';

const socialLinks = [
    { label: 'GitHub', href: profile.social.github },
    { label: 'LinkedIn', href: profile.social.linkedin },
] as const;

export const Footer = () => (
    <footer className="border-border/70 bg-background/50 border-t pb-24 md:pb-10">
        <Container>
            <div className="grid gap-12 py-14 md:grid-cols-12 md:gap-8 md:py-16">
                <div className="md:col-span-5">
                    <Link
                        href="#main-content"
                        className="text-foreground focus-visible:ring-ring inline-flex min-w-0 items-center gap-2 text-2xl font-semibold tracking-tight focus-visible:ring-2 focus-visible:outline-none"
                    >
                        <span className="truncate">{profile.firstName}</span>
                        <span className="text-cyan-400 drop-shadow-lg">{profile.lastName}</span>
                    </Link>
                    <p className="text-foreground mt-3 text-lg leading-7 font-medium">{profile.headline}</p>
                    <p className="text-muted-foreground mt-3 max-w-md text-sm leading-6">{profile.tagline}</p>
                </div>

                <div className="grid gap-10 sm:grid-cols-2 md:col-span-7 md:gap-8">
                    <nav aria-label="Footer navigation">
                        <h2 className="text-foreground text-sm font-semibold">Explore</h2>
                        <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
                            {navigationLinks.map((link) => (
                                <li key={link.id}>
                                    <a
                                        href={link.href}
                                        className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-sm text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 className="text-foreground text-sm font-semibold">Get in touch</h2>
                        <a
                            href={`mailto:${profile.email}`}
                            className="text-muted-foreground hover:text-primary focus-visible:ring-ring mt-4 inline-flex items-center gap-2 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                        >
                            <Mail aria-hidden="true" className="size-4" />
                            {profile.email}
                        </a>
                        <div className="mt-5 flex flex-wrap gap-2">
                            {socialLinks.map(({ label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="border-border bg-background text-foreground hover:border-primary/40 hover:bg-primary/5 focus-visible:ring-ring inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
                                >
                                    {label}
                                    <ArrowUpRight aria-hidden="true" className="size-4" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-border/70 text-muted-foreground flex flex-col gap-3 border-t py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
                <p>© {profile.fullName}</p>
                <p>{profile.location}</p>
            </div>
        </Container>
    </footer>
);
