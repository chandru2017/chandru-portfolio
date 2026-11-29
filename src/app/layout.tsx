import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { PageBackground } from '@/components/layout/page-background';
import { Footer } from '@/components/layout/footer';
import { MobileScheduleButton } from '@/components/layout/mobile-schedule-button';
import { Navbar } from '@/components/layout/navbar';
import { CtaBanner } from '@/components/layout/cta-banner';
import { SchedulerDialog } from '@/features/scheduler/components/scheduler-dialog';
import { SkipToContent } from '@/components/layout/skip-to-content';
import { SmoothScrollProvider } from '@/components/motion/smooth-scroll-provider';
import { Providers } from '@/store/providers';
import { profile } from '@/content/profile';

const geistSans = Geist({
    variable: '--font-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

const siteUrl = 'https://chandrasekaran.dev';
const title = 'Chandrasekaran A | Senior Frontend Engineer';
const description =
    'Portfolio of Chandrasekaran A, Senior Frontend Engineer and Frontend Lead. Building accessible, performant web applications with React, Next.js, and TypeScript.';

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#ffffff' },
        { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
    ],
};

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: title,
        template: '%s | Chandrasekaran A',
    },
    description,
    keywords: [
        'Senior Frontend Engineer',
        'Frontend Lead',
        'React Developer',
        'Next.js Developer',
        'TypeScript Developer',
        'Web Developer Portfolio',
        'Coimbatore',
    ],
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    publisher: profile.name,
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: siteUrl,
        siteName: 'Chandrasekaran A | Senior Frontend Engineer',
        title,
        description,
        images: [
            {
                url: '/opengraph-image',
                width: 1200,
                height: 630,
                alt: 'Chandrasekaran A - Senior Frontend Engineer Portfolio',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: ['/opengraph-image'],
        creator: '@chandrasekaran',
    },
    icons: {
        icon: '/favicon.ico',
        shortcut: '/favicon-16x16.png',
        apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
    alternates: {
        canonical: siteUrl,
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    sameAs: [
        profile.social.linkedin,
        profile.social.github,
    ],
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Coimbatore',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
    },
    knowsAbout: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'Tailwind CSS',
        'Redux Toolkit',
        'Web Performance',
        'Accessibility (WCAG)',
        'Frontend Architecture',
        'Design Systems',
    ],
    worksFor: {
        '@type': 'Organization',
        name: 'Freelance / Contract',
    },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            </head>
            <body className="flex min-h-full flex-col">
                <Providers>
                    <ThemeProvider>
                        <SmoothScrollProvider>
                            <PageBackground />
                            <SkipToContent />
                            <Navbar />
                            <div className="flex-1 pb-20 md:pb-0">{children}</div>
                            <CtaBanner />
                            <Footer />
                            <MobileScheduleButton />
                            <SchedulerDialog />
                        </SmoothScrollProvider>
                    </ThemeProvider>
                </Providers>
            </body>
        </html>
    );
}