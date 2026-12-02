import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { PageBackground } from '@/components/layout/PageBackground';
import { Footer } from '@/components/layout/Footer';
import { MobileScheduleButton } from '@/components/layout/MobileScheduleButton';
import { Navbar } from '@/components/layout/Navbar';
import { CtaBanner } from '@/components/layout/CtaBanner';
import { SchedulerDialog } from '@/features/scheduler/components/SchedulerDialog';
import { SkipToContent } from '@/components/layout/SkipToContent';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { Providers } from '@/store/Providers';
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
            className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased motion-reduce:scroll-auto`}
        >
            <head>
                <Script
                    id="theme-init"
                    strategy="beforeInteractive"
                    dangerouslySetInnerHTML={{
                        __html: `(() => {
                            let theme = 'system';
                            try {
                                const savedTheme = localStorage.getItem('theme');
                                if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
                            } catch {
                                theme = 'system';
                            }
                            const resolvedTheme =
                                theme === 'system'
                                    ? window.matchMedia('(prefers-color-scheme: dark)').matches
                                        ? 'dark'
                                        : 'light'
                                    : theme;
                            document.documentElement.classList.remove('light', 'dark');
                            document.documentElement.classList.add(resolvedTheme);
                            document.documentElement.style.colorScheme = resolvedTheme;
                        })();`,
                    }}
                />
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
                            <div className="flex-1 pb-8 md:pb-0">{children}</div>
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
