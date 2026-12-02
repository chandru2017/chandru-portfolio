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
import { metadata } from '@/config/seo/metadata';
import { viewport } from '@/config/seo/viewport';
import { personJsonLd } from '@/config/seo/person-json-ld';

const geistSans = Geist({
    variable: '--font-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export { metadata, viewport };

const RootLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <head>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            </head>
            <body className="flex min-h-full flex-col" suppressHydrationWarning>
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
};

export default RootLayout;
