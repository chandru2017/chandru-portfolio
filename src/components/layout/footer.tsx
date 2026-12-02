import { BriefcaseBusiness, Code2, Mail } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { navigationLinks, profile } from '@/content';

const socialLinks = [
    { label: 'GitHub', href: profile.social.github, Icon: Code2 },
    { label: 'LinkedIn', href: profile.social.linkedin, Icon: BriefcaseBusiness },
] as const;

export const Footer = () => {
    return (
        <footer className="border-border/70 bg-background/50 border-t pt-10 pb-24 md:pb-10">
            <Container>
                <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
                    <div className="max-w-sm">
                        <a
                            href="#main-content"
                            className="text-foreground focus-visible:ring-ring font-semibold tracking-tight focus-visible:ring-2 focus-visible:outline-none"
                        >
                            {profile.name}
                        </a>
                        <p className="text-muted-foreground mt-2 text-sm leading-6">
                            {profile.role} · {profile.location}
                        </p>
                    </div>

                    <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
                        {navigationLinks.map((link) => (
                            <a
                                key={link.id}
                                href={link.href}
                                className="text-muted-foreground hover:text-foreground focus-visible:ring-ring text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <div className="border-border/70 mt-8 flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <a
                        href={`mailto:${profile.email}`}
                        className="text-muted-foreground hover:text-primary focus-visible:ring-ring inline-flex w-fit items-center gap-2 text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none"
                    >
                        <Mail aria-hidden="true" className="size-4" />
                        {profile.email}
                    </a>
                    <div className="flex items-center gap-2">
                        {socialLinks.map(({ label, href, Icon }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={label}
                                className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring grid size-10 place-items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
                            >
                                <Icon aria-hidden="true" className="size-4" />
                            </a>
                        ))}
                    </div>
                </div>
            </Container>
        </footer>
    );
};
