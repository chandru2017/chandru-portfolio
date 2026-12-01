import type { Metadata } from 'next';
import { siteUrl, siteTitle, siteDescription, siteKeywords } from './site';
import { profile } from '@/content/profile';

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: siteTitle,
        template: '%s | Chandrasekaran A',
    },
    description: siteDescription,
    keywords: siteKeywords,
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
        title: siteTitle,
        description: siteDescription,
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
        title: siteTitle,
        description: siteDescription,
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
